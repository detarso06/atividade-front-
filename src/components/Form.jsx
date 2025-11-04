import React, { useState } from "react";
import "./Form.css";

export default function BookForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [category, setCategory] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    // validação simples
    if (title.trim() === "" || author.trim() === "") {
      alert("Preencha pelo menos título e autor.");
      return;
    }
    onAdd({ title: title.trim(), author: author.trim(), category: category.trim() });
    // limpa o form
    setTitle("");
    setAuthor("");
    setCategory("");
  }

  return (
    <form className="book-form" onSubmit={handleSubmit}>
      <h2>Adicionar Livro</h2>

      <label>
        Título
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Ex.: O Senhor dos Anéis"
          required
        />
      </label>

      <label>
        Autor
        <input
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          placeholder="Ex.: J. R. R. Tolkien"
          required
        />
      </label>

      <label>
        Categoria
        <input
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          placeholder="Ex.: Fantasia, Ficção, Técnico..."
        />
      </label>

      <div className="form-actions">
        <button type="submit">Adicionar</button>
      </div>
    </form>
  );
}



