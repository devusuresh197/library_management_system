import mongoose from "mongoose";

const bookSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    author: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true },
    isbn: { type: String, required: true, trim: true },
    keywords: [{ type: String, trim: true }],
    description: { type: String, default: "" },
    quantity: { type: Number, required: true, min: 0 },
    availableQuantity: { type: Number, required: true, min: 0 },
    location: { type: String, default: "" },
    cover: { type: String, default: "" }
  },
  { timestamps: true }
);

export const Book = mongoose.model("Book", bookSchema);
