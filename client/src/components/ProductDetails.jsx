import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getProduct } from "../api";

function ProductDetails({ onAdd, busy }) {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;
    setProduct(null);
    setError("");
    setQuantity(1);

    getProduct(id)
      .then((data) => {
        if (!ignore) setProduct(data);
      })
      .catch((err) => {
        if (!ignore) setError(err.message);
      });

    return () => {
      ignore = true;
    };
  }, [id]);

  if (error) return <p className="status error">{error}</p>;
  if (!product) return <p className="status">Loading product...</p>;

  const outOfStock = product.stock === 0;

  function handleSubmit(e) {
    e.preventDefault();
    onAdd(product, Number(quantity));
  }

  return (
    <>
      <Link to="/">Back to products</Link>

      <div className="details">
        <img src={product.images[0] || product.thumbnail} alt={product.title} />

        <div>
          <h1>{product.title}</h1>
          <p className="muted">{product.brand || product.category}</p>
          <p className="price">${product.price.toFixed(2)}</p>
          <p>{product.description}</p>
          <p>Rating: {product.rating} / 5</p>
          <p>{outOfStock ? "Sold out" : `${product.stock} in stock`}</p>

          <form className="add-form" onSubmit={handleSubmit}>
            <label htmlFor="quantity">Quantity</label>
            <input
              id="quantity"
              type="number"
              min="1"
              max={product.stock}
              required
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              disabled={outOfStock}
            />
            <button type="submit" disabled={busy || outOfStock}>
              Add to cart
            </button>
          </form>
        </div>
      </div>
    </>
  );
}

export default ProductDetails;
