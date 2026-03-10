const express = require("express");
const { registerController, verifyEmailController, loginController, profileController, logoutController } = require("../controllers/auth.user.controller");
const authMiddleware = require("../middleware/auth.middleware");

const router = express.Router();

router.post("/register", registerController);

router.get("/verify-email/:token", verifyEmailController);

router.post("/login", loginController);

router.get("/profile", authMiddleware, profileController);

router.post("/logout", authMiddleware, logoutController);

module.exports = router;
