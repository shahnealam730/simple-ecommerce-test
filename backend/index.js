
import express from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// In-memory product data
const products = [
  {
    id: 1,
    name: "Classic T-Shirt",
    image: "https://picsum.photos/seed/tshirt/400/300",
    description: "Soft cotton tee in classic fit.",
    price: 499
  },
  {
    id: 2,
    name: "Denim Jeans",
    image: "https://picsum.photos/seed/jeans/400/300",
    description: "Slim-fit denim with stretch.",
    price: 1299
  },
  {
    id: 3,
    name: "Sneakers",
    image: "https://picsum.photos/seed/sneakers/400/300",
    description: "Lightweight daily sneakers.",
    price: 1999
  },
  {
    id: 4,
    name: "Backpack",
    image: "https://picsum.photos/seed/bag/400/300",
    description: "Durable, water-resistant bag.",
    price: 1499
  }
];

// GET /api/products - fetch product list
app.get('/api/products', (req, res) => {
  res.json({ products });
});

// POST /api/orders - place an order
app.post('/api/orders', (req, res) => {
  const { firstName, lastName, address, items } = req.body || {};

  // Basic validation
  if (!firstName || !lastName || !address) {
    return res.status(400).json({ message: 'First name, last name, and address are required.' });
  }

  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ message: 'Cart items are required.' });
  }

  // Simulate order placement
  console.log('--- New Order ---');
  console.log('Customer:', firstName, lastName);
  console.log('Address:', address);
  console.log('Items:', items);
  console.log('-----------------');

  return res.json({ message: 'Order placed successfully!' });
});

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
