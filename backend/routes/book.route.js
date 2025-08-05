import { Router } from "express";
import Book from "../models/books.model.js";
import {
  deleteBooks,
  getAllBooks,
  getBooksById,
  saveBooks,
  updatedBooks,
} from "../controllers/book.controller.js";
const router = Router();

//get all books

router.get("/", getAllBooks);
//get single books/:id

router.get("/:id", getBooksById);
//a save books /api/books

router.post("/", saveBooks);
// updated a  books /api/books/:id

router.put("/:id", updatedBooks);
// delete a  books /api/books/:id

router.delete("/:id", deleteBooks);
export default router;
