import { Book } from "../models/Book.js";
import { Request } from "../models/Request.js";
import { Setting } from "../models/Setting.js";
import { User } from "../models/User.js";
import { getLateDays } from "../utils/date.js";

export async function getStudentDashboard(req, res, next) {
  try {
    const [requests, setting] = await Promise.all([
      Request.find({ userId: req.user._id }),
      Setting.findOne()
    ]);

    const fines = requests.reduce(
      (sum, request) => sum + getLateDays(request.dueDate, request.status) * (setting?.finePerDay || 0),
      0
    );

    res.json({
      stats: {
        borrowed: requests.filter((item) => item.status === "issued").length,
        requests: requests.filter((item) => ["requested", "approved", "reserved"].includes(item.status)).length,
        fines
      }
    });
  } catch (error) {
    next(error);
  }
}

export async function getAdminDashboard(_req, res, next) {
  try {
    const [books, requests, students, setting] = await Promise.all([
      Book.countDocuments(),
      Request.find(),
      User.countDocuments({ role: "student" }),
      Setting.findOne()
    ]);

    const totalFines = requests.reduce(
      (sum, request) => sum + getLateDays(request.dueDate, request.status) * (setting?.finePerDay || 0),
      0
    );

    res.json({
      stats: {
        totalBooks: books,
        issued: requests.filter((item) => item.status === "issued").length,
        pending: requests.filter((item) => item.status === "requested").length,
        overdue: requests.filter((item) => item.status === "issued" && getLateDays(item.dueDate, item.status) > 0).length,
        totalStudents: students,
        totalFines
      }
    });
  } catch (error) {
    next(error);
  }
}
