const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

async function request(path, method = "GET", body) {
  const options = { method };
  if (body) {
    options.headers = { "Content-Type": "application/json" };
    options.body = JSON.stringify(body);
  }

  let response;
  try {
    response = await fetch(BASE_URL + path, options);
  } catch {
    throw new Error("Cannot reach the server. Is it running?");
  }

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message);
  }
  return data;
}

export const getProducts = () => request("/products");
export const getProduct = (id) => request(`/products/${id}`);
export const searchProducts = (text) =>
  request(`/products/search?q=${encodeURIComponent(text)}`);

export const getCart = () => request("/cart");
export const getCartSummary = () => request("/cart/summary");
export const addToCart = (productId, quantity) =>
  request("/cart", "POST", { productId, quantity });
export const updateCartItem = (id, quantity) =>
  request(`/cart/${id}`, "PUT", { quantity });
export const deleteCartItem = (id) => request(`/cart/${id}`, "DELETE");
export const clearCart = () => request("/cart", "DELETE");
