import { PRODUCTS } from "../data/products";
import ProductCard from "./ProductCard";

function ProductList() {
  return (
    <section className="products-section">
      <div className="section-heading">
        <h2>Products</h2>
        <span>{PRODUCTS.length} items available</span>
      </div>

      <div className="products-grid">
        {PRODUCTS.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}

export default ProductList;