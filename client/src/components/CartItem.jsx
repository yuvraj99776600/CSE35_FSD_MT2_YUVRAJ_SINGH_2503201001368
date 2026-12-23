import { Link } from "react-router-dom";

function CartItem({ item, busy, onUpdate, onRemove }) {
  return (
    <li className="cart-item">
      <img src={item.thumbnail} alt="" />

      <div className="cart-item-info">
        <Link to={`/product/${item.id}`}>{item.title}</Link>
        <span className="muted">${item.price.toFixed(2)} each</span>
      </div>

      <div className="quantity">
        <button
          onClick={() => onUpdate(item.id, item.quantity - 1)}
          disabled={busy || item.quantity === 1}
          aria-label={`Decrease quantity of ${item.title}`}
        >
          -
        </button>
        <span>{item.quantity}</span>
        <button
          onClick={() => onUpdate(item.id, item.quantity + 1)}
          disabled={busy || item.quantity >= item.stock}
          aria-label={`Increase quantity of ${item.title}`}
        >
          +
        </button>
      </div>

      <strong className="line-total">
        ${(item.price * item.quantity).toFixed(2)}
      </strong>

      <button
        className="link-button"
        onClick={() => onRemove(item.id)}
        disabled={busy}
        aria-label={`Remove ${item.title}`}
      >
        Remove
      </button>
    </li>
  );
}

export default CartItem;
