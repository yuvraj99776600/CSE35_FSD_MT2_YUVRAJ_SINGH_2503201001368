import { Link } from "react-router-dom";

function ProductCard({ product, onAdd, busy }) {
  const outOfStock = product.stock === 0;

  return (
    <article className="card">
      <Link to={`/product/${product.id}`} className="card-link">
        <img src={product.thumbnail} alt="" loading="lazy" />
        <h2>{product.title}</h2>
      </Link>
      <p className="muted">{product.category}</p>
      <div className="card-bottom">
        <strong>${product.price.toFixed(2)}</strong>
        <button
          onClick={() => onAdd(product)}
          disabled={busy || outOfStock}
          aria-label={`Add ${product.title} to cart`}
        >
          {outOfStock ? "Sold out" : "Add"}
        </button>
      </div>
    </article>
  );
}

export default ProductCard;
