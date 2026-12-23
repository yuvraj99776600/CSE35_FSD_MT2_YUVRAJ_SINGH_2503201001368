import { Link } from "react-router-dom";
import CartItem from "./CartItem";
import CartSummary from "./CartSummary";

function Cart({ items, summary, busy, onUpdate, onRemove, onClear }) {
  if (items.length === 0) {
    return (
      <p className="status">
        Your cart is empty. <Link to="/">Browse products</Link>
      </p>
    );
  }

  return (
    <>
      <div className="page-heading">
        <h1>Your cart</h1>
      </div>

      <div className="cart-layout">
        <ul className="cart-items">
          {items.map((item) => (
            <CartItem
              key={item.id}
              item={item}
              busy={busy}
              onUpdate={onUpdate}
              onRemove={onRemove}
            />
          ))}
        </ul>
        <CartSummary summary={summary} busy={busy} onClear={onClear} />
      </div>
    </>
  );
}

export default Cart;
