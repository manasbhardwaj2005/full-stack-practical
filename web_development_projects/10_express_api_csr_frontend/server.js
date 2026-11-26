const express = require('express');
const path = require('path');
const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

let products = [
  { id: 1, name: 'Mechanical Keyboard', price: 120, rating: 4.8 },
  { id: 2, name: 'Wireless Mouse', price: 60, rating: 4.5 }
];

app.get('/api/products', (req, res) => res.json(products));

app.post('/api/products', (req, res) => {
  const newProduct = {
    id: Date.now(),
    name: req.body.name,
    price: Number(req.body.price),
    rating: Number(req.body.rating)
  };
  products.push(newProduct);
  res.status(201).json(newProduct);
});

app.listen(3000, () => console.log('Running on http://localhost:3000'));