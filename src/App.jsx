import React, { useState, useEffect } from "react";
import BookForm from "./components/Form.jsx";
import BookList from "./components/List.jsx";
import "./App.css";

const STORAGE_KEY = "biblioteca_books_v1";

export default function App() {
  const [books, setBooks] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
    } catch (error) {
  console.error("Erro ao salvar no localStorage:", error);
}

  }, [books]);

  function addBook(book) {
  
    const newBook = { ...book, id: Date.now().toString() + Math.random().toString(36).slice(2,7) };
    setBooks(prev => [newBook, ...prev]);
  }

  function removeBook(id) {
    setBooks(prev => prev.filter(b => b.id !== id));
  }

  return (
    <div className="app-container">
      <header>
        <h1>Biblioteca</h1>
        <p>Cadastre livros (título, autor, categoria). Remova itens com o botão ao lado.</p>
      </header>

      <main>
        <section className="form-section">
          <BookForm onAdd={addBook} />
        </section>

        <section className="list-section">
          <BookList books={books} onRemove={removeBook} />
        </section>
      </main>

      <footer>
        <small>Projeto mini — Biblioteca • Exemplo em React</small>
      </footer>1
    </div>
  );
}
