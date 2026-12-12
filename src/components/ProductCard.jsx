function ProductCard({ title, price, category = "General", inStock, onAddToCart, children }) {
  return (
    <div className={`product-card ${inStock ? "" : "out-of-stock"}`}>
      {children && <div className="badge">{children}</div>}
      
      <h3>{title}</h3>
      <p className="category">{category}</p>
      <p className="price">₱{price.toLocaleString("en-PH", { minimumFractionDigits: 2 })}</p>
      
      <p className={inStock ? "in-stock-label" : "out-label"}>
        {inStock ? "In Stock" : "Out of Stock"}
      </p>
      
      <button disabled={!inStock} onClick={() => onAddToCart(title)}>
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;