const User = require("../models/user.model");
const jwt = require("jsonwebtoken");
const sendMail = require("../services/mail.service");

const registerController = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const userExist = await User.findOne({ email });

    if (userExist) {
      return res.status(400).json({
        message: "User already exists",
      });
    }

    const user = await User.create({
      name,
      email,
      password,
    });

    const token = jwt.sign({ email: user.email }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });

    const verifyLink = `${process.env.BASE_URL}/api/auth/verify-email/${token}`;

    const html = `
      <h2>Email Verification</h2>
      <p>Please click the link below to verify your email</p>
      <a href="${verifyLink}">Verify Email</a>
    `;

    await sendMail(user.email, "Verify your Email", html);

    res.status(201).json({
      message: "Registration successful. Please verify your email.",
    });
  } catch (error) {
    res.status(500).json({ message: "Server error resister" });
  }
};

const verifyEmailController = async (req, res) => {
  try {
    const { token } = req.params;

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findOne({ email: decoded.email });

    if (!user) {
      return res.redirect(`${process.env.FRONTEND_URL}?verified=false`)
    }

    user.isVerified = true;
    await user.save();

   
    res.redirect(`${process.env.FRONTEND_URL}?verified=true`)

  } catch (error) {
    res.redirect(`${process.env.FRONTEND_URL}?verified=false`)
  }
};

const loginController = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({
        message: "User not Found",
      });
    }

    if (!user.isVerified) {
      return res.status(401).json({
        message: "Please verify your Email first",
      });
    }

    const isMatch = await user.comparePass(password);

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid credentials",
      });
    }

    const token = user.generateJWT();

res.cookie("token", token, {
  httpOnly: true,
  secure: false,
  sameSite: "strict",
  maxAge: 24 * 60 * 60 * 1000
});

res.json({ 
  message: 'Login successful', 
  user: { id: user._id, name: user.name, email: user.email }  
})
  } catch (error) {
    res.status(500).json({
      message: "Server error",
    });
  }
};

const profileController = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");

    if (!user) {
      return res.status(400).json({
        message: "user not found",
      });
    }

      res.json({
        name: user.name,
        email: user.email,
      });
  } catch (error) {

    console.log("error=>",error);
    
    res.status(500).json({
      message: "Server error in profile",
      
    });
  }
};

const logoutController = async (req, res) => {
  try {

    res.clearCookie("token");

    res.json({
      message: "Logout successful"
    });

  } catch (error) {

    res.status(500).json({
      message: "Server error in logout"
    });

  }
};

module.exports = {
  registerController,
  verifyEmailController,
  loginController,
  profileController,
  logoutController
};
