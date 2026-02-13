import axios from "axios"
import { getCookie } from "../../lib/cookie";

export const Home = () => {

    const handleClick = async () => {
        try {
            const token = getCookie()
            const res = await axios.get("http://localhost:8000/auth/test", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            console.log(res.data);
        } catch (e) {
            console.log(e.response.data.message);
            
        }
        
    }

    return <button onClick={handleClick}>Check Auth</button>
}