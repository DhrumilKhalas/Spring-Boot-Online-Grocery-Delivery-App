# GroceryMart: Full-Stack Online Grocery Delivery App (Spring Boot, React, MongoDB)

A full-stack grocery delivery platform with three parts: a **Spring Boot REST API**, a **React customer storefront** and a **React admin panel**. Customers browse groceries, manage a cart and pay online with **Razorpay**; admins add products with images stored on **AWS S3** and update order statuses. Authentication uses **Spring Security with JWT**, and data is stored in **MongoDB**.

## Features

**Customer storefront** (`grocerymart_frontend`)
- Browse and search groceries across 7 categories, such as Fresh Produce, Dairy Products and Healthy Beverages, with a detail page for each item
- Register and log in with JWT authentication; ordering and order history are only available to logged-in users
- Cart saved on the server, with subtotal, shipping (₹10 flat), 10% tax and total
- Checkout with delivery details and **Razorpay** online payment, with the payment signature verified on the server
- "My Orders" page to track order status

**Admin panel** (`adminpanel`)
- Admin login that only accepts accounts with the `ADMIN` role, with logout
- Add groceries with a name, description, price, category and image upload (stored on AWS S3)
- List and delete groceries
- View all orders and update their status: Packing Order, Out for delivery or Delivered

**Backend** (`grocerymart_backend`)
- Layered architecture: controllers, service interfaces with implementations, repositories, entities and request/response DTOs
- Stateless JWT authentication with a custom filter, BCrypt password hashing and CORS for both frontends
- **Role-based access control:** browsing groceries is public, the cart, checkout and order history need a logged-in user, and adding or deleting groceries and managing all orders require the `ADMIN` role
- Unit tests for user registration with JUnit 5 and Mockito

## API endpoints

| Area | Endpoints | Access |
|---|---|---|
| Auth | `POST /api/register`, `POST /api/login` | Public |
| Groceries | `GET /api/groceries`, `GET /api/groceries/{id}` | Public |
| Grocery management | `POST /api/groceries` (with image), `DELETE /api/groceries/{id}` | Admin |
| Cart | `GET /api/cart`, `POST /api/cart`, `POST /api/cart/remove`, `DELETE /api/cart` | Logged-in user |
| Orders | `POST /api/orders/create`, `POST /api/orders/verify`, `GET /api/orders`, `DELETE /api/orders/{orderId}` | Logged-in user |
| Order management | `GET /api/orders/all`, `PATCH /api/orders/status/{orderId}` | Admin |

## Tech stack

**Backend:** Java 21, Spring Boot 3.4, Spring Web, Spring Security, Spring Data MongoDB, JWT (jjwt), AWS SDK for S3, Razorpay Java SDK, Lombok, JUnit 5, Mockito, Maven

**Frontend and admin panel:** React 19, Vite, React Router, axios, Bootstrap 5, Bootstrap Icons, React Toastify

**Services:** MongoDB, AWS S3, Razorpay

## How to run

**Prerequisites:** Java 21, Node.js, a MongoDB database (local or [MongoDB Atlas](https://www.mongodb.com/atlas)), an AWS S3 bucket and [Razorpay](https://razorpay.com) test keys.

1. **Backend:** fill in the placeholders in `grocerymart_backend/src/main/resources/application.properties` (MongoDB URI and database, AWS access key, secret key, region and bucket name, a JWT secret and Razorpay key and secret), then run:

```bash
cd grocerymart_backend
./mvnw spring-boot:run
```

The API starts at `http://localhost:8080`.

2. **Customer storefront:** set your Razorpay key ID in `grocerymart_frontend/src/util/contants.js`, then run:

```bash
cd grocerymart_frontend
npm install
npm run dev
```

3. **Admin panel:**

```bash
cd adminpanel
npm install
npm run dev
```

4. **Create an admin account:** register a user through the storefront, then give it the admin role in MongoDB:

```js
db.users.updateOne({ email: "admin@example.com" }, { $set: { role: "ADMIN" } })
```

Log in to the admin panel with that account. New sign-ups are always regular customers.

The storefront and admin panel run on `http://localhost:5173` and `http://localhost:5174` (whichever starts first gets 5173), the two origins the backend allows.

## Project structure

```
grocerymart_backend/     Spring Boot API: controllers, services, repositories, entities, DTOs, JWT filter, security and AWS config
grocerymart_frontend/    Customer storefront: pages (home, explore, details, cart, checkout, orders), components, services and cart context
adminpanel/              Admin dashboard: add groceries, list groceries and manage orders
```
