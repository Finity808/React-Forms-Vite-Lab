import React, { useEffect, useState } from "react";
import ShoppingList from "./ShoppingList";
import Header from "./Header";
import itemData from "../data/items";
/* in src/main.jsx or src/index.jsx */
import "../App.css";

function App() {
  // items live here so ItemForm can add to the master list
  const [items, setItems] = useState(itemData);

  // dark mode (tests sometimes check this class name, keep it)
  const [isDarkMode, setIsDarkMode] = useState(false);
  function handleDarkModeClick() {
    setIsDarkMode((d) => !d);
  }

  // ⬇️ ItemForm will call this (we'll pass it down via ShoppingList next)
  function handleItemFormSubmit(newItem) {
    setItems((prev) => [...prev, newItem]);
  }

  // enable our background styling hook (gloss glass theme)
  useEffect(() => {
    document.body.classList.add("sc-glass-bg");
    return () => document.body.classList.remove("sc-glass-bg");
  }, []);

  return (
    <div className={"App " + (isDarkMode ? "dark" : "light")}>
      <div className="sc-shell">
        {/* top glass panel */}
        <div className="sc-panel sc-top">
          <Header isDarkMode={isDarkMode} onDarkModeClick={handleDarkModeClick} />
        </div>

        {/* main glass panel (ShoppingList renders Filter + ItemForm + Items) */}
        <div className="sc-panel">
          <ShoppingList
            items={items}
            onItemFormSubmit={handleItemFormSubmit}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
