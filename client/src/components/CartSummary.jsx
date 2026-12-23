function CartSummary({ summary, busy, onClear }) {
  return (
    <aside className="summary">
      <h2>Summary</h2>
      <dl>
        <dt>Products</dt>
        <dd>{summary.totalItems}</dd>
        <dt>Total quantity</dt>
        <dd>{summary.totalQuantity}</dd>
        <dt className="total">Total</dt>
        <dd className="total">${summary.totalPrice.toFixed(2)}</dd>
      </dl>
      <button className="clear-button" onClick={onClear} disabled={busy}>
        Clear cart
      </button>
    </aside>
  );
}

export default CartSummary;
