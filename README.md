Smart Inventory Allocation System
Overview

This project implements a Smart Inventory Allocation System using Node.js, Express, Sequelize, and PostgreSQL.

The system manages product inventory received in batches and allocates stock to customer orders using a FIFO (First In First Out) strategy. The goal is to simulate how real-world warehouses handle incoming stock and order fulfillment.

This project was developed as part of a backend take-home assignment. 

Backend Take-Home Assignment

Tech Stack

Node.js

Express.js

PostgreSQL

Sequelize ORM

JavaScript

System Design

The system models the following entities:

Products

Represents items that can be stocked and ordered.

Stock Batches

Represents stock received over time. Each batch tracks:

total quantity

remaining quantity

received time

Orders

Represents customer orders placed for products.

Order Allocations

Tracks how an order is fulfilled from one or more stock batches.

Database Schema

The system contains four main tables:

Products
StockBatches
Orders
OrderAllocations
Relationships
Products
   │
   ├── StockBatches
   │
   └── Orders
           │
           └── OrderAllocations
                    │
                    └── StockBatches

A product can have many stock batches.

A product can have many orders.

An order may be fulfilled from multiple batches.

Allocations track how stock batches fulfill an order.

FIFO Allocation Logic

Orders are fulfilled using First In First Out (FIFO).

Example:

Stock batches:

Batch	Quantity
Batch 1	50
Batch 2	30

Order request:

Order: 60 units

Allocation:

Batch 1 → 50
Batch 2 → 10

Remaining stock:

Batch	Remaining
Batch 1	0
Batch 2	20

This ensures older stock is used first.

API Endpoints
Create Product
POST /products

Request

{
  "name": "iphone"
}

Response

201 Created
Add Stock
POST /stock

Request

{
  "productId": 1,
  "quantity": 50
}

Response

201 Created
Place Order
POST /orders

Request

{
  "productId": 1,
  "quantity": 60
}

Response example

{
  "order": {
    "id": 1,
    "productId": 1,
    "quantity": 60
  },
  "allocations": [
    {
      "batchId": 1,
      "quantity": 50
    },
    {
      "batchId": 2,
      "quantity": 10
    }
  ]
}
Get Order Details
GET /orders/:id

Example

GET /orders/1

Response includes:

order details

product

allocations

stock batches used

Handling Edge Cases
Product Not Found
404 Not Found

If a product does not exist.

Insufficient Stock
400 Bad Request

Returned when available inventory cannot fulfill an order.

Multi-Batch Allocation

Orders can be fulfilled from multiple batches, ensuring FIFO ordering.

Concurrency Handling

If multiple orders arrive simultaneously for the same product, the system uses database transactions to maintain data integrity.

Transaction ensures:

Order creation
Batch updates
Allocation records

either all succeed or all fail together.

This prevents:

overselling stock

inconsistent inventory

partial updates

Under high concurrency (e.g. 1000 simultaneous orders):

Each order runs inside a database transaction.

Batch quantities are updated atomically.

If stock becomes insufficient, the transaction is rolled back.

This ensures inventory remains consistent.

Project Structure
src
 ├── config
 │    └── db.js
 │
 ├── models
 │    ├── product.js
 │    ├── stockBatch.js
 │    ├── order.js
 │    ├── orderAllocation.js
 │    └── index.js
 │
 ├── controllers
 │    ├── productController.js
 │    ├── stockController.js
 │    └── orderController.js
 │
 └── routes
      ├── productRoutes.js
      ├── stockRoutes.js
      └── orderRoutes.js
How to Run the Project
1 Install dependencies
npm install
2 Configure environment variables

Create a .env file:

PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=warehouse_inventory_db
DB_USER=postgres
DB_PASSWORD=yourpassword
3 Run the server
npm start 

Server will start on:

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