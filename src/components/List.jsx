import React from "react";
import "./List.css";

export default function BookList({ books = [], onRemove }) {
  if (!books.length) {
    return (
      <div className="book-list empty">
        <p>A lista está vazia. Adicione seu primeiro livro!</p>
      </div>
    );
  }

  return (
    <div className="book-list">
      <h2>Livros ({books.length})</h2>
      <ul>
        {books.map((b) => (
          <li key={b.id} className="book-item">
            <div className="book-main">
              <strong className="book-title">{b.title}</strong>
              <span className="book-author">por {b.author}</span>
              {b.category ? <span className="book-cat">{b.category}</span> : null}
            </div>
            <div className="book-actions">
              <button className="remove-btn" onClick={() => onRemove(b.id)}>Remover</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
