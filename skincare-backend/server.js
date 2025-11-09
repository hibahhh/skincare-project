// Simple Express backend for Skincare site
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const jwt = require('jsonwebtoken');
const app = express();
const PORT = process.env.PORT || 5000;
const SECRET = process.env.JWT_SECRET || 'devsecret';

// Middleware
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Simple auth middleware
function authMiddleware(req, res, next) {
  const auth = req.headers.authorization;
  if (!auth) return res.status(401).json({ error: 'Missing Authorization header' });
  const token = auth.split(' ')[1];
  try {
    const payload = jwt.verify(token, SECRET);
    req.user = payload;
    next();
  } catch (err) {
    return res.status(401).json({ error: 'Invalid token' });
  }
}

// Dummy product data (images are public Unsplash / Pexels links)
const products = [
  {
    id: 1,
    name: "Rose Glow Serum",
    price: 19.99,
    description: "Lightweight serum for radiant skin. With rosehip extract.",
    image: "https://images.unsplash.com/photo-1580281657524-0a6f6f6f2b8a?w=1200&q=80&auto=format&fit=crop"
  },
  {
    id: 2,
    name: "Hydrating Face Cream",
    price: 24.99,
    description: "Daily moisturizer for normal to dry skin.",
    image: "https://images.unsplash.com/photo-1580281657524-7d1f7d1f7d1f?w=1200&q=80&auto=format&fit=crop"
  },
  {
    id: 3,
    name: "Gentle Cleanser",
    price: 12.50,
    description: "Foam-free cleanser suitable for sensitive skin.",
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=1200&q=80&auto=format&fit=crop"
  }
];

// Public API
app.get('/api/products', (req, res) => {
  res.json(products);
});

// Protected endpoint example
app.get('/api/profile', authMiddleware, (req, res) => {
  res.json({ user: req.user, message: 'This is protected profile data' });
});

// Simple login to get a token (dummy)
app.post('/api/auth/login', (req, res) => {
  const { username, password } = req.body;
  // Dummy check: accept any username/password
  if (!username || !password) return res.status(400).json({ error: 'username and password required' });
  const token = jwt.sign({ username }, SECRET, { expiresIn: '6h' });
  res.json({ token });
});

app.listen(PORT, () => {
  console.log(`Skincare backend running on port ${PORT}`);
});
