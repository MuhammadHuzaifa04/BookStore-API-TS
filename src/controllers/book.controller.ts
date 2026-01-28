import { Request, response, Response } from 'express';
import { Book } from '../models/book.model';

// CREATE
export const createBook = async (req: Request, res: Response) => {
  try {
    const book = await Book.create(req.body);
    res.status(201).json(book);
  } catch (error: any) {
    res.status(404).json({ message: error.message });
  }
};
export const getBooks = async (req: Request, res: Response) => {
  const books = await Book.find();
  res.status(201).json(books);
};
export const getBookById = async (req: Request, res: Response) => {
  const book = await Book.findById(req.params.id);
  res.json(book);
};
export const updateBook = async (req: Request, res: Response) => {
  const book = await Book.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  }); //every update create is saved in book
  res.status(201).json(book);
};

export const deleteBook = async (req: Request, res: Response) => {
  const book = await Book.findByIdAndDelete(req.params.id);
  res.json({ message: 'Book deleted successfully' });
};
