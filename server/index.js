const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 4000;

app.use(cors());
app.use(express.json());

// In-memory orders store
let nextId = 4;
const orders = [
  {
    id: 1,
    customerName: 'Amit Sharma',
    status: 'PENDING',
    items: ['Shirt', 'Trousers'],
    totalAmount: 250,
    createdAt: new Date(Date.now() - 1000 * 60 * 60).toISOString()
  },
  {
    id: 2,
    customerName: 'Neha Verma',
    status: 'IN_PROGRESS',
    items: ['Dress'],
    totalAmount: 300,
    createdAt: new Date(Date.now() - 1000 * 60 * 30).toISOString()
  },
  {
    id: 3,
    customerName: 'Rahul Singh',
    status: 'READY',
    items: ['Suit', 'Shirt'],
    totalAmount: 550,
    createdAt: new Date(Date.now() - 1000 * 60 * 10).toISOString()
  }
];

// GET /api/orders?status=READY
app.get('/api/orders', (req, res) => {
  const { status } = req.query;

  if (status) {
    const filtered = orders.filter((order) => order.status === status);
    return res.json(filtered);
  }

  res.json(orders);
});

// GET /api/orders/:id
app.get('/api/orders/:id', (req, res) => {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) {
    return res.status(400).json({ error: 'Invalid order id' });
  }

  const order = orders.find((o) => o.id === id);
  if (!order) {
    return res.status(404).json({ error: 'Order not found' });
  }

  res.json(order);
});

// TODO (Implementation Task A): Add POST /api/orders to create a new order

app.listen(PORT, () => {
  console.log(`LaundryFlow server listening on http://localhost:${PORT}`);
});
