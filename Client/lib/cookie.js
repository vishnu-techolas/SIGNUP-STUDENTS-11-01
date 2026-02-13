import { jwtDecode } from "jwt-decode"

const studentTokenKey = "STKEY";

export const setCookie = (token) => {
    const decoded = jwtDecode(token)
    const to_utc = new Date(decoded.exp * 1000).toUTCString(); // memory allocation
    document.cookie = `${studentTokenKey}=${token}; expires=${to_utc}`
}

export const getCookie = () => {
    const cookie = document.cookie.split(";");
    for (const ck of cookie) {
        if (ck.trim().startsWith(studentTokenKey)) {
            return ck.split("=")[1]
        }
    }
    return null;
}