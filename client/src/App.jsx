import { useEffect, useState } from "react";
import { Link, Route, Routes } from "react-router-dom";
import * as api from "./api";
import Navbar from "./components/Navbar";
import ProductList from "./components/ProductList";
import ProductDetails from "./components/ProductDetails";
import Cart from "./components/Cart";
import Screenshots from "./components/Screenshots";

const emptySummary = { totalItems: 0, totalQuantity: 0, totalPrice: 0 };

function App() {
  const [cart, setCart] = useState([]);
  const [summary, setSummary] = useState(emptySummary);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  async function loadCart() {
    const [items, totals] = await Promise.all([
      api.getCart(),
      api.getCartSummary(),
    ]);
    setCart(items);
    setSummary(totals);
  }

  useEffect(() => {
    loadCart().catch((err) => setMessage(err.message));
  }, []);

  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => setMessage(""), 3000);
    return () => clearTimeout(timer);
  }, [message]);

  // every cart button goes through here: call the api, then reload the cart
  async function changeCart(action, successMessage = "") {
    setBusy(true);
    try {
      await action();
      await loadCart();
      setMessage(successMessage);
    } catch (err) {
      setMessage(err.message);
    } finally {
      setBusy(false);
    }
  }

  function handleAdd(product, quantity = 1) {
    changeCart(
      () => api.addToCart(product.id, quantity),
      `${product.title} added to cart`
    );
  }

  return (
    <>
      <Navbar cartCount={summary.totalQuantity} />

      <main className="container">
        <Routes>
          <Route
            path="/"
            element={<ProductList onAdd={handleAdd} busy={busy} />}
          />
          <Route
            path="/product/:id"
            element={<ProductDetails onAdd={handleAdd} busy={busy} />}
          />
          <Route
            path="/cart"
            element={
              <Cart
                items={cart}
                summary={summary}
                busy={busy}
                onUpdate={(id, quantity) =>
                  changeCart(() => api.updateCartItem(id, quantity))
                }
                onRemove={(id) => changeCart(() => api.deleteCartItem(id))}
                onClear={() => changeCart(() => api.clearCart())}
              />
            }
          />
          <Route path="/screenshots" element={<Screenshots />} />
          <Route
            path="*"
            element={
              <p className="status">
                Page not found. <Link to="/">Go to products</Link>
              </p>
            }
          />
        </Routes>
      </main>

      <div className="toast-area" role="status">
        {message && <p className="toast">{message}</p>}
      </div>
    </>
  );
}

export default App;
