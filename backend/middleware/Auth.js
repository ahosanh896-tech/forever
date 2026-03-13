import jwt from "jsonwebtoken";

const authUser = (req, res, next) => {
  const { token } = req.headers;

  if (!token) {
    return res.json({ success: false, message: "Not authorized" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded.id; // attach authenticated user
    next();
  } catch (error) {
    res.json({ success: false, message: "Invalid token" });
  }
};

export default authUser;
