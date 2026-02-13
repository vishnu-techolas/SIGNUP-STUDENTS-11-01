import axios from "axios";
import { useState } from "react";
import { getCookie, setCookie } from "../../lib/cookie"

export const StudentLogin = () => {

    const [formData, setFormData] = useState({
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
            const response = await axios.post("http://localhost:8000/auth/login", formData);
            const token = response.data.token;
            setCookie(token);
            getCookie()
            console.log("Loggedin");
            
        } catch (err) {
            return console.log(err.response.data.message);
        }
    }

    return <div>
        <form onChange={handleFormChange} onSubmit={handleFormSubmit}>
            <input type="email" name="email" />
            <input type="password" name="password" />
            <button type="submit">Submit</button>
        </form>
    </div>
}