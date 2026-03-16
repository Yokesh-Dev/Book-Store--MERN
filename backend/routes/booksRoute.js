import express from "express";
import { Book } from "../models/bookModel.js";

const router = express.Router();

// ✅ Route to CREATE a new book
router.post("/", async (req, res) => {
  try {
    const { title, author, publishYear } = req.body;
    if (!title || !author || !publishYear) {
      return res.status(400).json({ message: "Send all required fields: title, author, publishYear" });
    }

    const book = await Book.create({ title, author, publishYear });
    return res.status(201).json(book);
  } catch (error) {
    console.log(error.message);
    return res.status(500).json({ message: error.message });
  }
});

// ✅ Route to GET all books (needed for your table)
router.get("/", async (req, res) => {
  try {
    const books = await Book.find();
    return res.status(200).json({ data: books }); // wrap in { data: [...] } for frontend
  } catch (error) {
    console.log(error.message);
    return res.status(500).json({ message: error.message });
  }
});

// ✅ Route to GET one book by ID
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const book = await Book.findById(id);
    if (!book) return res.status(404).json({ message: "Book not found" });
    return res.status(200).json(book);
  } catch (error) {
    console.log(error.message);
    return res.status(500).json({ message: error.message });
  }
});

// ✅ Route to UPDATE a book by ID
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { title, author, publishYear } = req.body;
    if (!title || !author || !publishYear) {
      return res.status(400).json({ message: "Send all required fields: title, author, publishYear" });
    }

    const updatedBook = await Book.findByIdAndUpdate(id, { title, author, publishYear }, { new: true });
    if (!updatedBook) return res.status(404).json({ message: "Book not found" });

    return res.status(200).json(updatedBook);
  } catch (error) {
    console.log(error.message);
    return res.status(500).json({ message: error.message });
  }
});

// ✅ Route to DELETE a book by ID
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const deletedBook = await Book.findByIdAndDelete(id);
    if (!deletedBook) return res.status(404).json({ message: "Book not found" });

    return res.status(200).json({ message: "Book deleted successfully" });
  } catch (error) {
    console.log(error.message);
    return res.status(500).json({ message: error.message });
  }
});

export default router;
