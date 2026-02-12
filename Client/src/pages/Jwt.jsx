import axios from "axios";
import { useState } from "react";

export const JWT = () => {
    const [token, setToken] = useState("");

    const getToken = async () => {
        try {
            const response = await axios.get("http://localhost:8000/auth/create-token")
            setToken(response.data.token)
        } catch (error) {
            console.log(error);
        }
    }

    return <div>
        <button onClick={getToken}>Generate Token</button>
        <p style={{
            wordBreak: "break-all"
        }}>Generated Token: {token}</p>
    </div>
};