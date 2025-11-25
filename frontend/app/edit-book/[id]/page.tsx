"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import axios from "axios";

export default function EditBookPage() {
  const { id } = useParams();
  const router = useRouter();

  const [formData, setFormData] = useState({
    bookName: "",
    price: "",
    authorName: "",
    publishDate: "",
    imageUrl: "",
    image: null as File | null,
  });

  //  Fetch the existing book data
  useEffect(() => {
    const fetchBook = async () => {
      try {
        const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/${id}`);
        const book = res.data.data || res.data; // depends on backend response
        setFormData({
          bookName: book.bookName || "",
          price: book.price || "",
          authorName: book.authorName || "",
          publishDate: book.publishDate || "",
          imageUrl: book.image || "",
          image: null,
        });
      } catch (err) {
        console.error("Error fetching book:", err);
      }
    };
    if (id) fetchBook();
  }, [id]);

  //  Handle input change
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  //  Handle update submit
  const handleUpdate = async () => {
    try {
      const data = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        if (value) data.append(key, value as any);
      });

      await axios.put(`${process.env.NEXT_PUBLIC_API_URL}/${id}`, data, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      alert(" Book updated successfully!");
      router.push("/admin");
    } catch (error) {
      console.error("Update failed:", error);
    }
  };

  return (
    <main className="max-w-lg mx-auto p-6 bg-white shadow-lg rounded-2xl mt-10">
      <h1 className="text-2xl font-bold mb-5 text-black"> Edit Book</h1>

      <input
        name="bookName"
        placeholder="Book Name"
        value={formData.bookName}
        onChange={handleChange}
        className="w-full mb-2 p-2 border border-black rounded text-black"
      />
      <input
        name="price"
        placeholder="Price"
        value={formData.price}
        onChange={handleChange}
        className="w-full mb-2 p-2 border border-black rounded text-black"
      />
      <input
        name="authorName"
        placeholder="Author Name"
        value={formData.authorName}
        onChange={handleChange}
        className="w-full mb-2 p-2 border border-black rounded text-black"
      />
      <input
        type="date"
        name="publishDate"
        placeholder="Publish Year"
        value={
          formData.publishDate
            ? new Date(formData.publishDate).toISOString().split("T")[0]
            : ""
        }
        onChange={handleChange}
        className="w-full mb-2 p-2 border border-black rounded text-black"
      />

      <input
        type="file"
        name="image"
        onChange={handleChange}
        className="w-full mb-2 p-2 border border-black rounded text-black"
      />
      {formData.imageUrl && (
        <img
          src={`http://localhost:8000/uploads/${formData.imageUrl}`}
          alt={formData.imageUrl}
          className="w-12 h-12 object-cover rounded-2xl"
        />
      )}

      <button
        onClick={handleUpdate}
        className="mt-4 bg-blue-600 text-white w-full p-2 rounded"
      >
        Update Book
      </button>
    </main>
  );
}
