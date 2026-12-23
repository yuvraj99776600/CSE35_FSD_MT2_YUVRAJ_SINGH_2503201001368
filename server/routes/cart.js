const express = require("express");
const { findProduct } = require("../data/products");

const router = express.Router();

// the cart is kept in memory, so it is empty again after a server restart
let cart = [];

function findItem(id) {
  return cart.find((item) => item.id === Number(id));
}

function isValidQuantity(quantity) {
  return Number.isInteger(quantity) && quantity > 0;
}

// GET /cart
router.get("/", (req, res) => {
  res.json(cart);
});

// GET /cart/summary
router.get("/summary", (req, res) => {
  let totalQuantity = 0;
  let totalPrice = 0;

  for (const item of cart) {
    totalQuantity += item.quantity;
    totalPrice += item.price * item.quantity;
  }

  res.json({
    totalItems: cart.length,
    totalQuantity,
    totalPrice: Number(totalPrice.toFixed(2)),
  });
});

// POST /cart   body: { productId, quantity }
router.post("/", async (req, res) => {
  const { productId, quantity = 1 } = req.body || {};

  if (!isValidQuantity(quantity)) {
    return res.status(400).json({ message: "Quantity must be 1 or more" });
  }

  const product = await findProduct(productId);
  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  const item = findItem(product.id);
  const newQuantity = item ? item.quantity + quantity : quantity;

  if (newQuantity > product.stock) {
    return res
      .status(400)
      .json({ message: `Only ${product.stock} left in stock` });
  }

  if (item) {
    item.quantity = newQuantity;
    return res.json(item);
  }

  const newItem = {
    id: product.id,
    title: product.title,
    price: product.price,
    thumbnail: product.thumbnail,
    stock: product.stock,
    quantity,
  };
  cart.push(newItem);
  res.status(201).json(newItem);
});

// PUT /cart/:id   body: { quantity }
router.put("/:id", (req, res) => {
  const { quantity } = req.body || {};
  const item = findItem(req.params.id);

  if (!item) {
    return res.status(404).json({ message: "Item is not in the cart" });
  }
  if (!isValidQuantity(quantity)) {
    return res.status(400).json({ message: "Quantity must be 1 or more" });
  }
  if (quantity > item.stock) {
    return res.status(400).json({ message: `Only ${item.stock} left in stock` });
  }

  item.quantity = quantity;
  res.json(item);
});

// DELETE /cart/:id
router.delete("/:id", (req, res) => {
  const item = findItem(req.params.id);

  if (!item) {
    return res.status(404).json({ message: "Item is not in the cart" });
  }

  cart = cart.filter((cartItem) => cartItem.id !== item.id);
  res.json({ message: "Item removed" });
});

// DELETE /cart
router.delete("/", (req, res) => {
  cart = [];
  res.json({ message: "Cart cleared" });
});

module.exports = router;
