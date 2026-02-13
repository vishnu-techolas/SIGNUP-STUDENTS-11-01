import { BrowserRouter, Routes, Route } from "react-router";
import { JWT } from "./pages/Jwt";
import { StudentSignup } from "./pages/StudentSignup";
import { StudentLogin } from "./pages/StudentLogin";

export const App = () => {
    return <BrowserRouter>
        <Routes>
            <Route path="/jwt" Component={JWT} />
            <Route path="/signup" Component={StudentSignup} />
            <Route path="/login" Component={StudentLogin} />
        </Routes>
    </BrowserRouter>
}
