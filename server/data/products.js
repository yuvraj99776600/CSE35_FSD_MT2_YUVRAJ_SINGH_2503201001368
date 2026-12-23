// limit=0 returns every product instead of the default 30
const PRODUCTS_URL = "https://dummyjson.com/products?limit=0";

let products = null;
let pendingRequest = null;

async function fetchProducts() {
  try {
    const response = await fetch(PRODUCTS_URL, {
      signal: AbortSignal.timeout(60000),
    });
    if (!response.ok) {
      throw new Error(`status ${response.status}`);
    }
    const data = await response.json();
    products = data.products;
    return products;
  } catch (err) {
    console.error("dummyjson request failed:", err.message);
    const error = new Error("Could not load products, please try again");
    error.status = 502;
    throw error;
  } finally {
    pendingRequest = null;
  }
}

// dummyjson is only called once, after that products come from memory
async function getProducts() {
  if (products) return products;

  if (!pendingRequest) {
    pendingRequest = fetchProducts();
  }
  return pendingRequest;
}

async function findProduct(id) {
  const all = await getProducts();
  return all.find((product) => product.id === Number(id));
}

module.exports = { getProducts, findProduct };
