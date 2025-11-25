import express from "express";
import multer from "multer";
import path from "path";
import {
  createBook,
  getBooks,
  getBookById,
  deleteBook,
  updateBook,
} from "../controllers/BookController";

const router = express.Router();
// const upload = multer({ dest: "uploads/" });

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage });
router.post("/add", upload.single("image"), createBook);
router.get("/", getBooks);
router.get("/:id", getBookById);
router.put("/:id", upload.single("image"), updateBook);
router.delete("/:id", deleteBook);

export default router;
