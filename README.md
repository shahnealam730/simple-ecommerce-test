
# Simple E-commerce Test (React + Node)

## Project Structure
```
simple-ecommerce-test/
  backend/       # Node.js + Express API
  frontend/      # React + Vite app
```

## How to Run (Local)

### 1) Backend
```bash
cd backend
npm install
npm run dev  # starts http://localhost:4000
```

### 2) Frontend (in a new terminal)
```bash
cd frontend
npm install
npm run dev  # starts http://localhost:5173
```
Open the URL printed by Vite (usually http://localhost:5173).

## Features
- Product list (image, name, description, price, add to cart)
- Cart page with quantity, line totals, grand total
- Checkout form (first name, last name, address)
- "Place Order" sends POST to backend with validation and shows success message
- Clean structure, reusable components, React Context for cart state, axios service layer
