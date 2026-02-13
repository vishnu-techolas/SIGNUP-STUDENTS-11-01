const { Router } = require("express");
const controller = require("../controllers/auth.controller");

const authRoute = Router();

authRoute.get("/create-token", controller.createToken);
authRoute.get("/verify-token", controller.verifyToken);
authRoute.post("/signup", controller.studentSignup);
authRoute.post("/login", controller.studentLogin);

module.exports = authRoute;