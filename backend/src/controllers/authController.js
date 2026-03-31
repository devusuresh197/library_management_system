import { User } from "../models/User.js";
import { comparePassword, hashPassword, signToken } from "../utils/auth.js";

function sanitizeUser(user) {
  return {
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    department: user.department
  };
}

export async function registerStudent(req, res, next) {
  try {
    const { name, email, password, department } = req.body;
    const existing = await User.findOne({ email: email.toLowerCase() });
    if (existing) {
      return next({ status: 409, message: "Email already registered" });
    }

    const user = await User.create({
      name,
      email: email.toLowerCase(),
      password: await hashPassword(password),
      role: "student",
      department
    });

    const token = signToken(user);
    res.status(201).json({ token, user: sanitizeUser(user) });
  } catch (error) {
    next(error);
  }
}

export async function login(req, res, next) {
  try {
    const { email, password, role } = req.body;
    const user = await User.findOne({ email: email.toLowerCase(), role });
    if (!user) {
      return next({ status: 401, message: "Invalid credentials" });
    }

    const matched = await comparePassword(password, user.password);
    if (!matched) {
      return next({ status: 401, message: "Invalid credentials" });
    }

    const token = signToken(user);
    res.json({ token, user: sanitizeUser(user) });
  } catch (error) {
    next(error);
  }
}

export async function getMe(req, res) {
  res.json({ user: sanitizeUser(req.user) });
}
