import { Book } from "../models/Book.js";

export async function getBooks(req, res, next) {
  try {
    const { search = "", category, availability } = req.query;
    const filters = {};

    if (category && category !== "all") {
      filters.category = category;
    }

    let query = Book.find(filters).sort({ createdAt: -1 });
    let books = await query;

    if (search) {
      const value = search.toLowerCase();
      books = books.filter((book) =>
        [book.title, book.author, book.category, book.isbn, ...(book.keywords || [])]
          .join(" ")
          .toLowerCase()
          .includes(value)
      );
    }

    if (availability && availability !== "all") {
      books = books.filter((book) =>
        availability === "available" ? book.availableQuantity > 0 : book.availableQuantity <= 0
      );
    }

    res.json({ books });
  } catch (error) {
    next(error);
  }
}

export async function createBook(req, res, next) {
  try {
    const book = await Book.create(req.body);
    res.status(201).json({ book });
  } catch (error) {
    next(error);
  }
}

export async function updateBook(req, res, next) {
  try {
    const book = await Book.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!book) {
      return next({ status: 404, message: "Book not found" });
    }
    res.json({ book });
  } catch (error) {
    next(error);
  }
}

export async function deleteBook(req, res, next) {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);
    if (!book) {
      return next({ status: 404, message: "Book not found" });
    }
    res.json({ message: "Book deleted" });
  } catch (error) {
    next(error);
  }
}
