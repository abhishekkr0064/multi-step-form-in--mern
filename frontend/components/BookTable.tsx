"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import Link from "next/link";
import Image from "next/image";

export default function BookTable() {
  const [books, setBooks] = useState<any[]>([]);

  const fetchBooks = async () => {
    const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}`);
    setBooks(res.data);
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this book?")) {
      await axios.delete(`${process.env.NEXT_PUBLIC_API_URL}/${id}`);
      alert("Book deleted!");
      fetchBooks();
    }
  };

  return (
    <div className="overflow-x-auto mt-6">
      <table className="w-full border-collapse border text-center">
        <thead>
          {/* <tr>Books Details:</tr> */}
          <tr>
            <th className="border p-2">Image</th>
            <th className="border p-2">Book Name</th>
            <th className="border p-2">Author</th>
            <th className="border p-2">Price</th>
            <th className="border p-2">Year</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {books?.map((book) => (
            <tr key={book._id}>
              <td className="border p-2">
                {book.image && (
                  <Image
                    src={`http://localhost:8000/uploads/${book.image}`}
                    alt={book.bookName}
                    className="w-12 h-12 object-cover mx-auto"
                  />
                )}
              </td>
              <td className="border p-2">{book.bookName}</td>
              <td className="border p-2">{book.authorName}</td>
              <td className="border p-2">{book.price}</td>
              <td className="border p-2">
                {new Date(book.publishDate).toLocaleDateString()}
              </td>
              <td className="border p-2 space-x-2">
                <Link
                  href={`/edit-book/${book._id}`}
                  className="bg-blue-500 text-white px-3 py-1 rounded"
                >
                  Edit
                </Link>
                <button
                  onClick={() => handleDelete(book._id)}
                  className="bg-red-500 text-white px-3 py-1 rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
