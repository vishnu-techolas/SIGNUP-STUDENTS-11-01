const { Router } = require("express");
const controller = require("../controllers/auth.controller");
const authMiddleware = require("../middlewares/auth");

const authRoute = Router();

authRoute.get("/create-token", controller.createToken);
authRoute.get("/verify-token", controller.verifyToken);
authRoute.post("/signup", controller.studentSignup);
authRoute.post("/login", controller.studentLogin);
authRoute.get("/test", authMiddleware, controller.test);

module.exports = authRoute;