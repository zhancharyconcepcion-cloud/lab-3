import { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar";
import ProductCard from "./components/ProductCard";
import products from "./data/products";
import "./App.css";

function App() {
  // ---- Lab 3 cart state (keep as-is) ----
  const [cartMessage, setCartMessage] = useState("");

  // ---- NEW: filter state ----
  const [searchText, setSearchText] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sortOrder, setSortOrder] = useState("default");

  // ---- NEW: debounce effect ----
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchText);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchText]);

  // ---- NEW: compute filtered + sorted list (NOT state) ----
  let filteredProducts = products.filter((p) => {
    const matchesSearch = p.title
      .toLowerCase()
      .includes(debouncedSearch.toLowerCase());
    const matchesCategory = category === "All" || p.category === category;
    return matchesSearch && matchesCategory;
  });

  if (sortOrder === "low-high") {
    filteredProducts = [...filteredProducts].sort((a, b) => a.price - b.price);
  } else if (sortOrder === "high-low") {
    filteredProducts = [...filteredProducts].sort((a, b) => b.price - a.price);
  }

  // ---- NEW: document title effect ----
  useEffect(() => {
    document.title = `CvSU Mini Store (${filteredProducts.length} results)`;
  }, [filteredProducts.length]);

  // ---- NEW: clear filters handler ----
  const handleClear = () => {
    setSearchText("");
    setDebouncedSearch("");
    setCategory("All");
    setSortOrder("default");
  };

  return (
    <div className="app">
      <h1>CvSU Mini Store</h1>

      {/* NEW: SearchBar */}
      <SearchBar
        searchText={searchText}
        onSearchChange={setSearchText}
        category={category}
        onCategoryChange={setCategory}
        sortOrder={sortOrder}
        onSortChange={setSortOrder}
        onClear={handleClear}
      />

      {/* NEW: result count */}
      <p>Showing {filteredProducts.length} of {products.length} products</p>

      {/* NEW: empty state vs. grid */}
      {filteredProducts.length === 0 ? (
        <p className="empty-state">
          No products found. Try a different keyword or category.
        </p>
      ) : (
        <div className="product-grid">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              /* keep your Lab 3 cart props here */
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default App;