import mongoose from "mongoose";

const requestSchema = new mongoose.Schema(
  {
    bookId: { type: mongoose.Schema.Types.ObjectId, ref: "Book", required: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    type: { type: String, enum: ["borrow", "reserve"], required: true },
    status: {
      type: String,
      enum: ["requested", "approved", "rejected", "issued", "returned", "reserved"],
      required: true
    },
    requestedAt: { type: Date, default: Date.now },
    pickupDate: { type: Date, default: null },
    dueDate: { type: Date, default: null },
    returnedAt: { type: Date, default: null },
    finePaid: { type: Boolean, default: false }
  },
  { timestamps: true }
);

export const Request = mongoose.model("Request", requestSchema);
