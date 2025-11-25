import { Request, Response } from "express";
import BookModels from "../models/BookModels";

export const createBook = async (req: Request, res: Response) => {
  try {
    const { bookName, price, authorName, publishDate } = req.body;
    const image = req.file ? req.file.filename : "";

    const newBook = new BookModels({
      bookName,
      price,
      authorName,
      publishDate,
      image,
    });
    await newBook.save();
    res
      .status(201)
      .json({ message: "Book created successfully", book: newBook });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};

// READ ALL
export const getBooks = async (req: Request, res: Response) => {
  try {
    const books = await BookModels.find();
    res.status(200).json(books);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};
// READ SINGLE
export const getBookById = async (req: Request, res: Response) => {
  try {
    const book = await BookModels.findById(req.params.id);
    if (!book) return res.status(404).json({ message: "Book not found" });
    res.status(200).json(book);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};

// DELETE
export const deleteBook = async (req: Request, res: Response) => {
  try {
    const book = await BookModels.findByIdAndDelete(req.params.id);
    if (!book) return res.status(404).json({ message: "Book not found" });
    res.status(200).json({ message: "Book deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};

// UPDATE
export const updateBook = async (req: Request, res: Response) => {
  try {
    const { bookName, price, authorName, publishDate } = req.body;
    const updateData: any = { bookName, price, authorName, publishDate };
    if (req.file) updateData.image = req.file.filename;

    const book = await BookModels.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
    });
    if (!book) return res.status(404).json({ message: "Book not found" });
    res.status(200).json({ message: "Book updated successfully", book });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};
