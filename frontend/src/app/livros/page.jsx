"use client";

import { useEffect, useState } from "react";
import { BookCard } from "@/components/book-card";
import { Library } from "lucide-react";

export default function DashboardPage() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  const API_URL = "http://localhost:3000";

  useEffect(() => {
    async function loadBooks() {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch(`${API_URL}/api/books`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          throw new Error("Erro ao buscar livros");
        }

        const data = await response.json();

        // garante array
        const booksArray = Array.isArray(data)
          ? data
          : Array.isArray(data.books)
          ? data.books
          : [];

        setBooks(booksArray);

      } catch (error) {
        console.error("Erro:", error);
        setBooks([]);
      } finally {
        setLoading(false);
      }
    }

    loadBooks();
  }, []);

  const handleAction = async (bookId, type) => {
    try {
      const token = localStorage.getItem("token");

      const endpoint =
        type === "borrow"
          ? `${API_URL}/api/loans`
          : `${API_URL}/api/loans/return/${bookId}`;

      const method = type === "borrow" ? "POST" : "PATCH";

      const response = await fetch(endpoint, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body:
          type === "borrow"
            ? JSON.stringify({ book_id: bookId })
            : undefined,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Erro ao processar");
      }

      // atualiza lista sem reload
      setBooks((prevBooks) =>
        prevBooks.map((book) => {
          if (book.id === bookId) {
            return {
              ...book,
              available_qty:
                type === "borrow"
                  ? book.available_qty - 1
                  : book.available_qty + 1,

              user_has_active_loan: type === "borrow",
            };
          }

          return book;
        })
      );

    } catch (error) {
      console.error(error);
      alert(error.message);
    }
  };

  return (
    <div className="p-8 min-h-screen bg-background">
      <header className="mb-10">
        <div className="flex items-center gap-3">
          <Library className="size-10 text-primary" />

          <h1 className="text-4xl font-bold tracking-tight">
            Acervo Alexandria
          </h1>
        </div>

        <p className="text-muted-foreground mt-2">
          Escolha seu próximo conhecimento entre os{" "}
          {books.length} títulos disponíveis.
        </p>
      </header>

      {loading ? (
        <div className="flex justify-center py-20">
          <div className="flex flex-col items-center gap-2">
            <div className="size-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>

            <p className="text-lg font-medium text-muted-foreground">
              Abrindo os portões da biblioteca...
            </p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {books.length > 0 ? (
            books.map((book) => (
              <BookCard
                key={book.id}
                book={{
                  ...book,
                  isWithMe: book.user_has_active_loan || false,
                }}
                onAction={handleAction}
              />
            ))
          ) : (
            <div className="col-span-full text-center py-20 border-2 border-dashed rounded-xl">
              <p className="text-muted-foreground text-lg">
                Nenhum livro encontrado.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}