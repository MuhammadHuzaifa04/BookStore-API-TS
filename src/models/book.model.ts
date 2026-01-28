import mongoose from 'mongoose';
import { Schema, Document } from 'mongoose';

export interface IBook extends Document {
  title: string;
  author: string;
  price: number;
  isAvailable: boolean;
}

const bookSchema: Schema<IBook> = new Schema<IBook>(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    author: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    isAvailable: {
      type: Boolean,
      default: true,
    },
  },
  {
    //timestamp will different from requirements body
    timestamps: true, //createdat, updatedat
  }
);
export const Book = mongoose.model<IBook>('BOOK', bookSchema);
