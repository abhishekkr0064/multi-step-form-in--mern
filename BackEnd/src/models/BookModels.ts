// import mongoose from "mongoose";
// OR
import mongoose, { Schema, Document } from "mongoose";

export interface IBOOK extends Document {
  bookName: string;
  price: number;
  authorName: string;
  publishDate: Date;
  image: string;
}

const BookSchema: Schema = new Schema(
  {
    bookName: {
      type: String,
      require: true,
    },
    price: {
      type: Number,
      require: true,
    },
    authorName: {
      type: String,
      require: true,
    },
    publishDate: {
      type: Date,
    },
    image: {
      type: String,
    },
  },
  { timestamps: true }
);

export default mongoose.model<IBOOK>("Books", BookSchema);
