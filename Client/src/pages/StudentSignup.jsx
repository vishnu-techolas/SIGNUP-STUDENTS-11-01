import axios from "axios";
import { useState } from "react";

export const StudentSignup = () => {

    const [formData, setFormData] = useState({
        student_id: "",
        name: "",
        email: "",
        password: ""
    });

    const handleFormChange = (changeEvent) => {
        setFormData(prevFormData => ({
            ...prevFormData,
            [changeEvent.target.name]: changeEvent.target.value
        })); 
    }

    const handleFormSubmit = async (submitEvent) => {
        submitEvent.preventDefault();
        try {
            const response = await axios.post("http://localhost:8000/auth/signup", formData);
            // store token in cookie
            document.cookie = `MSKEY=${response.data.token};`
        } catch (err) {
            return console.log(err.response.data.message);
        }
    }

    return <div>
        <form onChange={handleFormChange} onSubmit={handleFormSubmit}>
            <input type="number" name="student_id" />
            <input type="text" name="name" />
            <input type="email" name="email" />
            <input type="password" name="password" />
            <button type="submit">Submit</button>
        </form>
    </div>
}