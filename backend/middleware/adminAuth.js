import jwt from "jsonwebtoken";

// Middleware to protect admin routes
const adminAuth = async (req, res, next) => {
  try {
    // Get token from request headers
    const { token } = req.headers;

    // If token is not provided
    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Not Authorized. Login Again",
      });
    }

    // Verify the token using JWT secret
    const token_decode = jwt.verify(token, process.env.JWT_SECRET);

    // Check if the role in token payload is admin
    if (token_decode.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Access denied",
      });
    }

    // If token is valid and role is admin, allow request to continue
    next();
  } catch (error) {
    // Handle invalid or expired token
    console.error(error);

    return res.status(401).json({
      success: false,
      message: "Invalid or expired token",
    });
  }
};

export default adminAuth;
