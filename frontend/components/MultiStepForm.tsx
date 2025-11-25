"use client";
import React, { useState } from "react";
import axios from "axios";
import Link from "next/link";

interface FormData {
  bookName: string;
  price: string;
  authorName: string;
  publishDate: string;
  image: File | null;
}

export default function MultiStepForm() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    bookName: "",
    price: "",
    authorName: "",
    publishDate: "",
    image: null,
  });
  const [loading, setLoading] = useState(false);

  // Handle input and file changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const nextStep = () => setStep((prev) => prev + 1);
  const prevStep = () => setStep((prev) => prev - 1);

  // Submit Handler with Reset
  const handleSubmit = async () => {
    try {
      setLoading(true);

      const data = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        data.append(key, value as any);
      });

      await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/add`, data, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      alert("Book submitted successfully!");

      // Reset all values
      setFormData({
        bookName: "",
        price: "",
        authorName: "",
        publishDate: "",
        image: null,
      });

      // Go back to first step
      setStep(1);
    } catch (error) {
      console.error(error);
      alert(" Failed to submit form");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-lg mx-auto p-6 bg-white shadow-lg rounded-2xl mt-10">
      <div className="flex items-center justify-between mb-6 p-4">
        {/* Left side */}
        <h2 className="text-xl font-semibold text-black">Step {step} of 3</h2>

        {/* Right side */}
        <Link
          href="/admin"
          className="bg-green-500 text-white px-4 py-2 rounded flex items-center gap-2 hover:bg-green-600 transition"
        >
          View Book
        </Link>
      </div>

      {/* STEP 1 */}
      {step === 1 && (
        <div>
          <label className="block mb-2 font-medium text-black">Book Name</label>
          <input
            type="text"
            name="bookName"
            value={formData.bookName}
            onChange={handleChange}
            className="w-full border p-2 rounded mb-4 text-black"
            placeholder="Enter book name"
          />

          <label className="block mb-2 font-medium text-black">Price</label>
          <input
            type="text"
            name="price"
            value={formData.price}
            onChange={handleChange}
            className="w-full border p-2 rounded mb-4 text-black"
            placeholder="Enter price"
          />

          <button
            onClick={nextStep}
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            Next →
          </button>
        </div>
      )}

      {/* STEP 2 */}
      {step === 2 && (
        <div>
          <label className="block mb-2 font-medium text-black">
            Author Name
          </label>
          <input
            type="text"
            name="authorName"
            value={formData.authorName}
            onChange={handleChange}
            className="w-full border p-2 rounded mb-4 text-black"
            placeholder="Enter author name"
          />

          <label className="block mb-2 font-medium text-black">
            Publish Date
          </label>
          <input
            type="Date"
            name="publishDate"
            value={formData.publishDate}
            onChange={handleChange}
            className="w-full border p-2 rounded mb-4 text-black"
            placeholder="Enter publish year"
          />

          <div className="flex justify-between">
            <button
              onClick={prevStep}
              className="bg-gray-400 text-white px-4 py-2 rounded"
            >
              ← Back
            </button>
            <button
              onClick={nextStep}
              className="bg-blue-600 text-white px-4 py-2 rounded"
            >
              Next →
            </button>
          </div>
        </div>
      )}

      {/* STEP 3 */}
      {step === 3 && (
        <div>
          <label className="block mb-2 font-medium text-black">
            Upload Image
          </label>
          <input
            type="file"
            name="image"
            onChange={handleChange}
            className="w-full border p-2 rounded mb-4 text-black"
          />

          <div className="flex justify-between">
            <button
              onClick={prevStep}
              className="bg-gray-400 text-white px-4 py-2 rounded"
              disabled={loading}
            >
              ← Back
            </button>
            <button
              onClick={handleSubmit}
              disabled={loading}
              className={`${
                loading
                  ? "bg-green-400 cursor-not-allowed"
                  : "bg-green-600 hover:bg-green-700"
              } text-white px-4 py-2 rounded`}
            >
              {loading ? "Submitting..." : "Submit"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
