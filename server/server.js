const express = require("express");
const cors = require("cors");
const productRoutes = require("./routes/products");
const cartRoutes = require("./routes/cart");
const { getProducts } = require("./data/products");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use("/products", productRoutes);
app.use("/cart", cartRoutes);

app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

app.use((err, req, res, next) => {
  console.error(err.message);
  res.status(err.status || 500).json({ message: err.message });
});

app.listen(PORT, (err) => {
  if (err) throw err; // for example when the port is already in use

  console.log(`Server running on http://localhost:${PORT}`);

  // load the products now so the first page visit is not slow
  getProducts()
    .then((products) => console.log(`${products.length} products loaded`))
    .catch((err) => console.log(err.message));
});
