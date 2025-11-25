import BookTable from "@/components/BookTable";
import Link from "next/link";

export default function AdminPage() {
  return (
    <main className="p-10">
      <h1 className="text-3xl font-bold text-center mb-5">📚 Admin Panel</h1>
      <div className="flex justify-end mb-4">
        <Link
          href="/add-book"
          className="bg-green-500 text-white px-4 py-2 rounded"
        >
          ➕ Add Book
        </Link>
      </div>
      <BookTable />
    </main>
  );
}
