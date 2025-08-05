import mongoose from "mongoose";
import Book from "../models/books.model.js";

//get all books
export const getAllBooks = async (req, res) => {
  try {
    const books = await Book.find();
    res.status(200).json({ success: true, data: books });
  } catch (error) {
    res.status(500).json({ success: false, message: `Error-${error.message}` });
  }
};

//get single books/:id
export const getBooksById = async (req, res) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(404).json({ success: false, message: "Invalid BookId" });
  }
  try {
    const book = await Book.findById(id);
    res.status(200).json({ success: true, data: book });
  } catch (error) {
    res.status(404).json({ success: false, message: `Error-${error.message}` });
  }
};

//a save books /api/books
export const saveBooks = async (req, res) => {
  //let's get the data from the body data we want to save

  const book = req.body;
  //check all fill field
  if (!book.title || !book.author || !book.language || !book.price) {
    return res
      .status(400)
      .json({ success: false, message: "please fill all fields" });
  }
  //let save a book

  const newBook = new Book(book);
  try {
    await newBook.save();
    res.status(201).json({ success: true, data: newBook });
  } catch (error) {
    res.status(500).json({ success: false, message: `Error-${error.message}` });
  }
};

// updated a  books /api/books/:id
export const updatedBooks = async (req, res) => {
  const { id } = req.params;
  const newBookInfo = req.body;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(404).json({ success: false, message: "Invalid BookId" });
  }
  try {
    const book = await Book.findByIdAndUpdate(id, newBookInfo, { new: true });
    res.status(200).json({ success: true, updatedBook: book });
  } catch (error) {
    res.status(404).json({ success: false, message: `Error-${error.message}` });
  }
};

// delete a  books /api/books/:id

export const deleteBooks = async (req, res) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(404).json({ success: false, message: "Invalid BookId" });
  }
  try {
    await Book.findByIdAndDelete(id);
    res
      .status(200)
      .json({ success: true, message: "delete book successfully" });
  } catch (error) {
    res.status(404).json({ success: false, message: `Error-${error.message}` });
  }
};
