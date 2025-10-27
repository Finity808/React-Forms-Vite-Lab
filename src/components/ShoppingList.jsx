import React, { useState, useMemo } from "react";
import ItemForm from "./ItemForm";
import Filter from "./Filter";
import Item from "./Item";

/**
 * Controlled-components lab wiring:
 * - Holds search text + selected category state
 * - Passes controlled props to <Filter />
 *   • search (value) + onSearchChange (callback)
 *   • onCategoryChange (callback)
 * - Receives onItemFormSubmit from App and forwards it to <ItemForm />
 * - Filters items by category AND search text (case-insensitive)
 */
function ShoppingList({ items, onItemFormSubmit }) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [search, setSearch] = useState("");

  // dropdown change (category)
  function handleCategoryChange(event) {
    setSelectedCategory(event.target.value);
  }

  // search input change (controlled)
  function handleSearchChange(value) {
    setSearch(value);
  }

  // filter items by category + search text
  const itemsToDisplay = useMemo(() => {
    const byCategory =
      selectedCategory === "All"
        ? items
        : items.filter((item) => item.category === selectedCategory);

    const q = search.trim().toLowerCase();
    if (!q) return byCategory;

    return byCategory.filter((item) =>
      item.name.toLowerCase().includes(q)
    );
  }, [items, selectedCategory, search]);

  return (
    <div className="ShoppingList">
      {/* controlled form; App will add the new item via onItemFormSubmit */}
      <ItemForm onItemFormSubmit={onItemFormSubmit} />

      {/* controlled filter (search + category) */}
      <Filter
        search={search}
        onSearchChange={handleSearchChange}
        onCategoryChange={handleCategoryChange}
      />

      <ul className="Items">
        {itemsToDisplay.map((item) => (
          <Item key={item.id} name={item.name} category={item.category} />
        ))}
      </ul>
    </div>
  );
}

export default ShoppingList;
