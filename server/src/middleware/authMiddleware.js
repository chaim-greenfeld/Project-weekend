import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

export function verifyToken(req, res, next) {
  try {
    // const authHeader = req.headers["authorization"];
    // if (!authHeader || !authHeader.startsWith("Bearer "))
    //   return res.status(401).json({ msg: "no token provided" });
    // const token = authHeader.split(" ")[1];

    // const decoded = jwt.verify(token, process.env.JWT_SECRET);
    // req.user = decoded;

    const token = req.cookies.token;

    if (!token) {
      return res.status(401).json({ msg: "no token" });
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid token" });
  }
}
