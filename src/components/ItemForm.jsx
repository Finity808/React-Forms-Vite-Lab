import React, { useState } from "react";
import { v4 as uuid } from "uuid";

/**
 * props:
 * - onItemFormSubmit: (newItem) => void
 *
 * controlled fields:
 * - name (text)
 * - category (select) — default "Produce"
 */
function ItemForm({ onItemFormSubmit }) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("Produce"); // required default

  function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim()) return;

    const newItem = {
      id: uuid(),
      name: name.trim(),
      category,
    };

    onItemFormSubmit && onItemFormSubmit(newItem);

    // reset form
    setName("");
    setCategory("Produce");
  }

  return (
    <form className="NewItem sc-form" onSubmit={handleSubmit}>
      <label>
        Name:
        <input
          type="text"
          name="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g., Strawberries"
        />
      </label>

      <label>
        Category:
        <select
          name="category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="Produce">Produce</option>
          <option value="Dairy">Dairy</option>
          <option value="Dessert">Dessert</option>
        </select>
      </label>

      <button type="submit">Add to List</button>
    </form>
  );
}

export default ItemForm;
