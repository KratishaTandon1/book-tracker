"use client";

import { useState, useEffect, FormEvent, ChangeEvent } from "react";

// Defines the shape of a book object
interface Book {
  id: number;
  title: string;
  author: string;
  filePath?: string;
}

// The URL for your backend API
const API_URL = "http://localhost:3001";

export default function Home() {
  // State variables for the component
  const [books, setBooks] = useState<Book[]>([]);
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [file, setFile] = useState<File | null>(null);

  // Function to fetch all books from the API
  const fetchBooks = async () => {
    try {
      const response = await fetch(`${API_URL}/books`);
      if (!response.ok) throw new Error("Failed to fetch");
      const data: Book[] = await response.json();
      setBooks(data);
    } catch (error) {
      console.error("Error fetching books:", error);
    }
  };

  // Fetch books when the component first loads
  useEffect(() => {
    fetchBooks();
  }, []);

  // Handles changes to the file input
  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFile(e.target.files[0]);
    }
  };

  // Handles the form submission to add a new book
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!title || !author) return;

    const formData = new FormData();
    formData.append('title', title);
    formData.append('author', author);
    if (file) {
      formData.append('file', file);
    }

    try {
      const response = await fetch(`${API_URL}/books`, {
        method: "POST",
        body: formData,
      });

      if (!response.ok) throw new Error("Failed to add book");

      // Reset form fields and update the book list
      setTitle("");
      setAuthor("");
      setFile(null);
      const fileInput = document.getElementById('file') as HTMLInputElement;
      if (fileInput) fileInput.value = '';
      
      fetchBooks();
    } catch (error) {
      console.error("Error adding book:", error);
    }
  };

  // Handles deleting a book
  const handleDelete = async (bookId: number) => {
    if (!confirm("Are you sure you want to delete this book?")) {
      return;
    }

    try {
      const response = await fetch(`${API_URL}/books/${bookId}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Failed to delete book');
      }

      fetchBooks();
    } catch (error) {
      console.error('Error deleting book:', error);
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center p-12 bg-gray-50">
      <div className="w-full max-w-2xl">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">
          My Book Tracker 📚
        </h1>

        <div className="bg-white p-6 rounded-lg shadow-md mb-8">
          <h2 className="text-2xl font-semibold mb-4">Add a New Book</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="title" className="block text-sm font-medium text-gray-700">Title</label>
              <input
                id="title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                placeholder="The Great Gatsby"
                required
              />
            </div>
            <div>
              <label htmlFor="author" className="block text-sm font-medium text-gray-700">Author</label>
              <input
                id="author"
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                placeholder="F. Scott Fitzgerald"
                required
              />
            </div>
            <div>
              <label htmlFor="file" className="block text-sm font-medium text-gray-700">Book File (Optional)</label>
              <input
                id="file"
                type="file"
                onChange={handleFileChange}
                className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
              />
            </div>
            <button
              type="submit"
              className="w-full py-2 px-4 bg-indigo-600 text-white font-semibold rounded-md hover:bg-indigo-700 focus:outline-none"
            >
              Add Book
            </button>
          </form>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
           <h2 className="text-2xl font-semibold mb-4">Reading List</h2>
           <ul className="space-y-3">
            {books.length > 0 ? (
              books.map((book) => (
                <li key={book.id} className="p-4 border rounded-md bg-gray-50 flex justify-between items-center">
                  <div>
                    <p className="font-bold text-lg text-gray-900">{book.title}</p>
                    <p className="text-sm text-gray-600">{book.author}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    {book.filePath && (
                      <a
                        href={`${API_URL}${book.filePath}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="py-1 px-3 bg-green-600 text-white text-sm font-semibold rounded-md hover:bg-green-700"
                      >
                        Open
                      </a>
                    )}
                    <button
                      onClick={() => handleDelete(book.id)}
                      className="py-1 px-3 bg-red-600 text-white text-sm font-semibold rounded-md hover:bg-red-700"
                    >
                      Delete
                    </button>
                  </div>
                </li>
              ))
            ) : (
              <p className="text-gray-500">Your reading list is empty!</p>
            )}
           </ul>
        </div>
      </div>
    </main>
  );
}