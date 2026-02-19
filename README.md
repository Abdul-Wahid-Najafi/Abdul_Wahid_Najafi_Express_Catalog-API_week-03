# Catalog API (Express.js MVC)

A simple RESTful API for managing products and categories. This
application uses a JSON file as the database and follows the MVC
architecture using Express.js.

---

## Features

- Read products and categories from JSON files
- Get all products and categories
- Get a single product or category by ID
- Search products and categories
- Pagination support using limit and offset
- Create a new product or category
- Update a product or category
- Delete a product or category
- Health check endpoint
- Proper error handling

---

## Getting Started

### Install dependencies

```bash
pnpm install
```

### Start the server

```bash
node server.js
```

The server will run on:

http://localhost:3000

---

## API Endpoints

### Health

GET /health → Check API status

---

### products

| Method | Route                                      | Description             |
| ------ | ------------------------------------------ | ----------------------- |
| GET    | `/products`                                | Get all products        |
| GET    | `/products/:id`                            | Get a product by ID     |
| GET    | `/products?search=office&limit=2&offset=2` | Search product by value |
| POST   | `/products`                                | Create a new product    |
| PUT    | `/products/:id`                            | Update a product        |
| DELETE | `/products/:id`                            | Delete a product        |

---

### Categories

| Method | Route                                        | Description              |
| ------ | -------------------------------------------- | ------------------------ |
| GET    | `/categories`                                | Get all categories       |
| GET    | `/categories/:id`                            | Get a category by ID     |
| GET    | `/categories?search=office&limit=2&offset=2` | Search category by value |
| POST   | `/categories`                                | Create a new category    |
| PUT    | `/categories/:id`                            | Update a category        |
| DELETE | `/categories/:id`                            | Delete a category        |

---

## Example Requests

### Products Example

#### Get all products

```bash
curl http://localhost:8000/products
```

#### Get a product by ID

```bash
curl http://localhost:3000/products/p1
```

#### Search product

```bash
curl "http://localhost:3000/products?search=office&limit=2&offset=2"
```

```bash
curl "http://localhost:3000/products?search=office"
```

#### Create a new product

```bash
curl -X POST http://localhost:3000/products   -H "Content-Type: application/json"   -d '{"name":"Pen","price":10,"category":"c1"}'
```

#### Update a product

```bash
curl -X PUT http://localhost:3000/products/p1   -H "Content-Type: application/json"   -d '{"name":"Pencil","price":5}'
```

#### Delete a product

```bash
curl -X DELETE http://localhost:3000/products/p1
```

---

---

### Categories Example

#### Get all Categories

```bash
curl http://localhost:8000/categories
```

#### Get a Category by ID

```bash
curl http://localhost:3000/categories/c1
```

#### Search Category

```bash
curl "http://localhost:3000/categories?search=office&limit=2&offset=2"
```

```bash
curl "http://localhost:3000/categories?search=office"
```

#### Create a new Category

```bash
curl -X POST http://localhost:3000/categories   -H "Content-Type: application/json"   -d '{"name":"Pen"}'
```

#### Update a Category

```bash
curl -X PUT http://localhost:3000/categories/c1   -H "Content-Type: application/json"   -d '{"name":"Pencil"}'
```

#### Delete a Categories

```bash
curl -X DELETE http://localhost:3000/categories/c1
```

---

## Author

Abdul Wahid Najafi

---

## Presentation Video Link 👇

```bash
https://drive.google.com/file/d/1E13jGgVyLj7SfYazDSMR5zfRHbTmdjdM/view?usp=sharing
```
