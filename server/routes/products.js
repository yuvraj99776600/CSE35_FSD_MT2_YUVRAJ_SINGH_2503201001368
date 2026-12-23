const express = require("express");
const { getProducts, findProduct } = require("../data/products");

const router = express.Router();

// GET /products
router.get("/", async (req, res) => {
  const products = await getProducts();
  res.json(products);
});

// GET /products/search?q=phone
// this has to stay above /:id, otherwise "search" is treated as an id
router.get("/search", async (req, res) => {
  const q = String(req.query.q || "").trim().toLowerCase();
  const products = await getProducts();

  const results = products.filter(
    (product) =>
      product.title.toLowerCase().includes(q) ||
      product.description.toLowerCase().includes(q) ||
      product.category.toLowerCase().includes(q)
  );

  res.json(results);
});

// GET /products/:id
router.get("/:id", async (req, res) => {
  const product = await findProduct(req.params.id);

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }
  res.json(product);
});

module.exports = router;
