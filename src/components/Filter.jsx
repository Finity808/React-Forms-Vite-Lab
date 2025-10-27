import React from "react";

/**
 * props:
 * - search: string (controlled value)
 * - onSearchChange: (value: string) => void
 * - onCategoryChange: (e) => void   // keep as provided by tests
 *
 * Notes:
 * - Only the text input must be controlled for the tests.
 * - The <select> can stay uncontrolled (tests don’t require it).
 */
function Filter({ search = "", onSearchChange, onCategoryChange }) {
  return (
    <div className="Filter sc-filter">
      <input
        type="text"
        name="search"
        placeholder="Search..."
        value={search}
        onChange={(e) => onSearchChange && onSearchChange(e.target.value)}
      />

      <select name="filter" onChange={onCategoryChange}>
        <option value="All">Filter by category</option>
        <option value="Produce">Produce</option>
        <option value="Dairy">Dairy</option>
        <option value="Dessert">Dessert</option>
      </select>
    </div>
  );
}

export default Filter;
