# Shopping Cart

React frontend with an Express backend. Product data comes from
https://dummyjson.com/products and is fetched by the backend only.

## Running it

Needs Node 22.12 or newer. Use two terminals.

```
cd server
npm install
npm start
```

```
cd client
npm install
npm run dev
```

Then open http://localhost:5173. The server runs on port 5000.

## Screenshots

These are also on the `/screenshots` page of the app.

![Product list](client/public/screenshots/home.png)
![Search results](client/public/screenshots/search.png)
![Product details](client/public/screenshots/details.png)
![Cart](client/public/screenshots/cart.png)

<img src="client/public/screenshots/home-mobile.png" alt="Product list on mobile" width="250"> <img src="client/public/screenshots/details-mobile.png" alt="Product details on mobile" width="250"> <img src="client/public/screenshots/cart-mobile.png" alt="Cart on mobile" width="250">

## API

| Method | Endpoint | Description |
| ------ | -------- | ----------- |
| GET | /products | all products |
| GET | /products/:id | one product |
| GET | /products/search?q=phone | search products |
| POST | /cart | add item, body `{ "productId": 1, "quantity": 2 }` |
| GET | /cart | show cart |
| PUT | /cart/:id | update quantity, body `{ "quantity": 3 }` |
| DELETE | /cart/:id | delete one item |
| DELETE | /cart | delete the whole cart |
| GET | /cart/summary | item count, quantity and total price |

`:id` in the cart routes is the product id.

The cart is stored in memory, so restarting the server empties it.
