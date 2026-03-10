import validator from "validator";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import userModel from "../models/userModel.js";

const createToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET);
};

// Route for user login
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await userModel.findOne({ email });

    if (!user) {
      return res.json({ success: false, message: "User doesn't exists" });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (isMatch) {
      const token = createToken(user._id);
      res.json({ success: true, token });
    } else {
      res.json({ success: false, message: "Invalid credentials" });
    }
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// Route for user register
const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // checking user already exists or not
    const exist = await userModel.findOne({ email });

    if (exist) {
      return res.json({ success: false, message: "User already exists" });
    }
    //validating email format & strong password
    if (!validator.isEmail(email)) {
      return res.json({ success: false, message: "Place enter a valid email" });
    }
    if (password.length < 8) {
      return res.json({
        success: false,
        message: "Place enter a strong password",
      });
    }
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = new userModel({
      name,
      email,
      password: hashedPassword,
    });

    const user = await newUser.save();

    const token = createToken(user._id);

    res.json({ success: true, token });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// Admin Login Controller
const adminLogin = async (req, res) => {
  try {
    // Get email and password sent from the client (request body)
    const { email, password } = req.body;

    // Check if provided credentials match the admin credentials
    // stored in environment variables (.env file)
    if (
      email === process.env.ADMIN_EMAIL &&
      password === process.env.ADMIN_PASSWORD
    ) {
      // Create a JWT token
      // Payload contains minimal information about the admin
      // JWT_SECRET signs the token to ensure authenticity
      // expiresIn sets token expiration time for security
      const token = jwt.sign(
        { email, role: "admin" }, // Payload (data stored inside the token)
        process.env.JWT_SECRET, // Secret key used to sign the token
        { expiresIn: "1h" },
      );

      // Send success response with token
      return res.status(200).json({
        success: true,
        token,
      });
    }

    // If email or password does not match
    // return authentication error
    return res.status(401).json({
      success: false,
      message: "Invalid credentials",
    });
  } catch (error) {
    console.error(error);

    // Send server error response
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export { loginUser, registerUser, adminLogin };
