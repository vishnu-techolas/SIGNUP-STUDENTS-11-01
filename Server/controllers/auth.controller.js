// JWT -> JSON WEB TOKEN
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const StudentModel = require("../models/student.model");

// JWT -> HEADER, PAYLOAD, SIGNATURE

const createToken = (_request, response) => {
    try {
        const token = jwt.sign({ message: "testing" }, "uytugvfhdftrdgfsdfer", {
            expiresIn: 10 // in seconds
        });
        return response.status(200).send({
            token
        })
    } catch (error) {
        return response.status(500).send({
            message: "Error creating token"
        })   
    }
}

const verifyToken = async (request, response) => {
    try {    
        const bearerToken = request.headers.authorization;
        const [_authType, token] = bearerToken.split(" ");
        try {
            const decoded = jwt.verify(token, "uytugvfhdftrdgfsdfer");
            
            if (decoded) {
                const currentTime = Math.floor(Date.now() / 1000);
                const expTime = decoded.exp;
                const session_time = expTime - currentTime;
                return response.status(200).send({
                    message: "Token is valid",
                    session_time
                })
            }
            return response.status(401).send({
                message: "Unauthorized. Please login again."
            })
        } catch (err) {
            return response.status(401).send({
                message: "Unauthorized. Please login again."
            })
        }
    } catch (error) {
        return response.status(500).send({
            message: "Error while verifying token"
        })   
    }
}

const studentSignup = async (request, response) => {
    try {
        // {student_id, name, email, password}
        const { student_id, name, email, password } = request.body;
        if(!student_id || !name || !email || !password) {
            return response.status(400).send({
                message: "All fields are required"
            })
        }
        // Validate using regular expressions
        const student = await StudentModel.findOne({ $or: [{ student_id: student_id }, { email: email }] });
        if (student) {
            if (student.student_id === student_id) {
                return response.status(409).send({
                    message: "Student ID already exists"
                })
            }
            if(student.email === email) {
                return response.status(409).send({
                    message: "Email already exists"
                })
            }
        }
        const userObj = {
            student_id,
            name,
            email,
            password
        }
        userObj.password = await bcrypt.hash(password, 10);
        const created_student = await StudentModel.create(userObj);
        if (!created_student) {
            return response.status(500).send({
                message: "Error creating student"
            })
        }
        return response.status(201).send({
            message: "Student created successfully"
        })
    } catch (err) {
        return response.status(500).send({
            message: err.message || "Internal server error"
        })
    }
}

const studentLogin = async (request, response) => {
    try {
        const { email, password } = request.body;
        // validation
        const student = await StudentModel.findOne({ email });
        if (!student) {
            return response.status(404).send({
                message: "Student not found."
            })
        }
        const isMatched = await bcrypt.compare(password, student.password);
        if (!isMatched) {
            return response.status(400).send({
                message: "Invalid credentials"
            })
        }
        const token = jwt.sign({
            student: { id: student.student_id }
        }, process.env.JWT_PRIVATE_KEY, {
            expiresIn: 3600 // 1hr in seconds
        })
        return response.status(200).send({
            message: "Loggedin",
            token
        })
    } catch (err) {
        return response.status(500).send({
            message: "Internal server error"
        })
    }
}

const test = async (request, response) => {
    return response.status(200).send({ message: "Hi" });
}

module.exports = { createToken, verifyToken, studentSignup, studentLogin, test };





