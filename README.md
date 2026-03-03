Smart Inventory Allocation System

Backend API for managing product inventory using FIFO stock allocation.
Built with Node.js, Express, Sequelize, and PostgreSQL.

This system allows:

Creating products

Adding stock batches

Placing orders

Allocating stock using FIFO

Viewing order allocation details

Live Deployment

The API is deployed on Railway.

Base URL:

https://inventory-allocation-system-production-c671.up.railway.app

You can directly test the API using this base URL.

API Endpoints
1. Create Product

POST /products

Example request:

{
  "name": "iphone"
}

Example URL:

https://inventory-allocation-system-production-c671.up.railway.app/products
2. Add Stock

POST /stock

Example request:

{
  "productId": 1,
  "quantity": 50
}

Example URL:

https://inventory-allocation-system-production-c671.up.railway.app/stock
3. Place Order

POST /orders

Example request:

{
  "productId": 1,
  "quantity": 30
}

Example URL:

https://inventory-allocation-system-production-c671.up.railway.app/orders
4. Get Order Details

GET /orders/:id

Example URL:

https://inventory-allocation-system-production-c671.up.railway.app/orders/1

This endpoint returns:

order information

product details

stock batches used for allocation

Tech Stack

Node.js

Express.js

PostgreSQL

Sequelize ORM

Railway (Deployment)

Project Structure
src
 ├── config
 │    └── db.js
 ├── controllers
 │    ├── productController.js
 │    ├── stockController.js
 │    └── orderController.js
 ├── models
 │    ├── product.js
 │    ├── stockBatch.js
 │    ├── order.js
 │    ├── orderAllocation.js
 │    └── index.js
 └── routes
      ├── productRoutes.js
      ├── stockRoutes.js
      └── orderRoutes.js
Database Schema

Tables used:

Products

StockBatches

Orders

OrderAllocations

SQL schema is provided in:

schema.sql
Running Locally

Clone repository

git clone <repository-url>

Install dependencies

npm install

Create .env file

Example:

PORT=3000
DB_NAME=warehouse_inventory_db
DB_USER=postgres
DB_PASSWORD=yourpassword
DB_HOST=localhost
DB_PORT=5432

Start server

npm start

Server will run at:

http://localhost:3000

Assumptions

Orders are placed for a single product at a time.

Inventory allocation follows FIFO.

Stock batches always belong to a valid product.

Database transactions maintain consistency.

Deliverables

This repository contains:

Working backend code

SQL schema (schema.sql)

API endpoints for inventory management

FIFO stock allocation logic

Author

Kunal Taneja
