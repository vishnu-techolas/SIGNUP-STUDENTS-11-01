const jwt = require("jsonwebtoken")

const authMiddleware = async (request, response, next) => {
    try {    
        const bearerToken = request.headers.authorization;
        const [_authType, token] = bearerToken.split(" ");
        try {
            const decoded = jwt.verify(token, process.env.JWT_PRIVATE_KEY);
            
            if (decoded) {
                next();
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
        console.log(error);
        
        return response.status(500).send({
            message: "Error while verifying token"
        })   
    }
}

module.exports = authMiddleware