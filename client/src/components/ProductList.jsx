import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { getProducts, searchProducts } from "../api";
import ProductCard from "./ProductCard";

function ProductList({ onAdd, busy }) {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") || "";

  const [products, setProducts] = useState([]);
  const [loadedQuery, setLoadedQuery] = useState(null);
  const [error, setError] = useState("");
  const loading = loadedQuery !== query;

  useEffect(() => {
    // ignore stops an old search from replacing the results of a newer one
    let ignore = false;

    async function load() {
      setError("");
      try {
        const data = query ? await searchProducts(query) : await getProducts();
        if (!ignore) setProducts(data);
      } catch (err) {
        if (!ignore) setError(err.message);
      } finally {
        if (!ignore) setLoadedQuery(query);
      }
    }

    load();
    return () => {
      ignore = true;
    };
  }, [query]);

  if (loading) return <p className="status">Loading products...</p>;
  if (error) return <p className="status error">{error}</p>;

  return (
    <>
      <div className="page-heading">
        <h1>{query ? `Results for "${query}"` : "All products"}</h1>
        <span>{products.length} items</span>
        {query && <Link to="/">Clear search</Link>}
      </div>

      {products.length === 0 ? (
        <p className="status">No products match your search.</p>
      ) : (
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAdd={onAdd}
              busy={busy}
            />
          ))}
        </div>
      )}
    </>
  );
}

export default ProductList;
