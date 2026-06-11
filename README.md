# Coffee Order Manager

A Node.js and Express application for placing, viewing, updating, and deleting coffee orders. It uses EJS for server-rendered pages and a JSON file as a lightweight database.

## Features

- Add coffee orders with customer name, email, coffee type, size, quantity, status, and notes.
- View all orders in a queue-style table.
- View a single order summary.
- Update existing orders.
- Delete orders.
- Validate customer input before saving.
- Store data in `data/orders.json`.

## Run Locally

```bash
npm install
npm start
```

Open `http://localhost:3000`.

## Routes

| Method | Route | Purpose |
| --- | --- | --- |
| GET | `/orders` | List all orders |
| GET | `/orders/new` | Show the add-order form |
| POST | `/orders` | Create an order |
| GET | `/orders/:id` | Show one order summary |
| GET | `/orders/:id/edit` | Show the edit form |
| POST | `/orders/:id/edit` | Update an order |
| POST | `/orders/:id/delete` | Delete an order |
| GET | `/analysis` | Explain the system design |

## System Design Analysis

The project demonstrates CRUD operations through the order routes and `models/orderStore.js`. Create, read, update, and delete behavior is separated from the route handlers so persistence can later be swapped from JSON to MongoDB without rewriting the templates.

Routing is organized in `routes/orders.js`, while `app.js` configures Express, EJS, static files, global route mounting, and error handling.

Middleware is used for parsing request bodies, serving static files, sharing navigation state with EJS templates, validating order input, and handling missing pages or server errors.

Template rendering is handled with EJS. The app renders dynamic pages for the order list, order form, order summary, error state, and architecture analysis. Shared partials keep the layout consistent.
