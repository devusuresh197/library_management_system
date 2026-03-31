import { Book } from "../models/Book.js";
import { Setting } from "../models/Setting.js";
import { User } from "../models/User.js";
import { hashPassword } from "../utils/auth.js";

const sampleBooks = [
  {
    title: "Clean Code",
    author: "Robert C. Martin",
    category: "Programming",
    isbn: "9780132350884",
    keywords: ["software", "coding", "best practices"],
    description: "A handbook of agile software craftsmanship.",
    quantity: 4,
    availableQuantity: 2,
    location: "Shelf A-1",
    cover: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=600&q=80"
  },
  {
    title: "Introduction to Algorithms",
    author: "Thomas H. Cormen",
    category: "Computer Science",
    isbn: "9780262046305",
    keywords: ["algorithms", "dsa"],
    description: "Comprehensive reference for algorithms and analysis.",
    quantity: 3,
    availableQuantity: 0,
    location: "Shelf A-3",
    cover: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=600&q=80"
  },
  {
    title: "Atomic Habits",
    author: "James Clear",
    category: "Self Development",
    isbn: "9780735211292",
    keywords: ["habits", "growth", "productivity"],
    description: "Practical guide to building better habits.",
    quantity: 5,
    availableQuantity: 5,
    location: "Shelf C-2",
    cover: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=600&q=80"
  }
];

export async function bootstrapData() {
  const adminCount = await User.countDocuments({ role: "admin" });
  if (adminCount === 0) {
    await User.create({
      name: process.env.ADMIN_NAME || "Main Librarian",
      email: (process.env.ADMIN_EMAIL || "admin@library.com").toLowerCase(),
      password: await hashPassword(process.env.ADMIN_PASSWORD || "admin123"),
      role: "admin",
      department: "Library Office"
    });
  }

  const setting = await Setting.findOne();
  if (!setting) {
    await Setting.create({ finePerDay: 15 });
  }

  const bookCount = await Book.countDocuments();
  if (bookCount === 0) {
    await Book.insertMany(sampleBooks);
  }
}
