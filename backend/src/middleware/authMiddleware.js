import jwt from "jsonwebtoken";
import { User } from "../models/User.js";

export async function protect(req, _res, next) {
  const header = req.headers.authorization;
  if (!header?.startsWith("Bearer ")) {
    return next({ status: 401, message: "Authentication required" });
  }

  try {
    const token = header.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id).select("-password");

    if (!user) {
      return next({ status: 401, message: "User not found" });
    }

    req.user = user;
    next();
  } catch {
    next({ status: 401, message: "Invalid token" });
  }
}

export function requireRole(role) {
  return (req, _res, next) => {
    if (req.user.role !== role) {
      return next({ status: 403, message: "Access denied" });
    }
    next();
  };
}
