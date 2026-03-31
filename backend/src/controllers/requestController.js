import { Book } from "../models/Book.js";
import { Request } from "../models/Request.js";
import { Setting } from "../models/Setting.js";
import { addDays, getLateDays } from "../utils/date.js";

async function enrichRequests(filter = {}) {
  const [requests, setting] = await Promise.all([
    Request.find(filter)
      .populate("bookId")
      .populate("userId", "-password")
      .sort({ createdAt: -1 }),
    Setting.findOne()
  ]);

  return requests.map((request) => {
    const lateDays = getLateDays(request.dueDate, request.status);
    const fineAmount = lateDays * (setting?.finePerDay || 0);
    return {
      id: request._id,
      type: request.type,
      status: request.status,
      requestedAt: request.requestedAt,
      pickupDate: request.pickupDate,
      dueDate: request.dueDate,
      returnedAt: request.returnedAt,
      finePaid: request.finePaid,
      lateDays,
      fineAmount,
      book: request.bookId,
      user: request.userId,
      userId: request.userId?._id,
      bookId: request.bookId?._id
    };
  });
}

export async function getRequests(req, res, next) {
  try {
    const filter = req.user.role === "admin" ? {} : { userId: req.user._id };
    const requests = await enrichRequests(filter);
    res.json({ requests });
  } catch (error) {
    next(error);
  }
}

export async function createRequest(req, res, next) {
  try {
    const { bookId, type } = req.body;
    const book = await Book.findById(bookId);
    if (!book) {
      return next({ status: 404, message: "Book not found" });
    }

    const existing = await Request.findOne({
      bookId,
      userId: req.user._id,
      status: { $in: ["requested", "approved", "issued", "reserved"] }
    });
    if (existing) {
      return next({ status: 409, message: "You already have an active request for this book" });
    }

    if (type === "borrow" && book.availableQuantity <= 0) {
      return next({ status: 400, message: "Book is not currently available for borrowing" });
    }

    const request = await Request.create({
      bookId,
      userId: req.user._id,
      type,
      status: type === "borrow" ? "requested" : "reserved"
    });

    const requests = await enrichRequests({ _id: request._id });
    res.status(201).json({ request: requests[0] });
  } catch (error) {
    next(error);
  }
}

export async function updateRequest(req, res, next) {
  try {
    const { status, pickupDate, finePaid } = req.body;
    const request = await Request.findById(req.params.id);
    if (!request) {
      return next({ status: 404, message: "Request not found" });
    }

    if (typeof finePaid === "boolean") {
      request.finePaid = finePaid;
    }

    if (pickupDate) {
      request.pickupDate = pickupDate;
    }

    if (status) {
      request.status = status;
      if (status === "issued") {
        const book = await Book.findById(request.bookId);
        if (!book || book.availableQuantity <= 0) {
          return next({ status: 400, message: "No available copies to issue" });
        }
        request.dueDate = addDays(pickupDate || new Date(), 14);
        await Book.findByIdAndUpdate(request.bookId, { $inc: { availableQuantity: -1 } });
      }

      if (status === "returned") {
        request.returnedAt = new Date();
        await Book.findByIdAndUpdate(request.bookId, { $inc: { availableQuantity: 1 } });
      }
    }

    await request.save();
    const requests = await enrichRequests({ _id: request._id });
    res.json({ request: requests[0] });
  } catch (error) {
    next(error);
  }
}
