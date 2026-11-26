const express = require('express');
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

let products = [
  { id: 1, name: 'Laptop', price: 999, description: 'High-performance laptop' }
];
let nextId = 2;

// INDEX - Get all products
app.get('/products', (req, res) => res.json(products));

// CREATE - Add new product
app.post('/products', (req, res) => {
  const { name, price, description } = req.body;
  const newProduct = { id: nextId++, name, price: Number(price), description };
  products.push(newProduct);
  res.status(201).json(newProduct);
});

// SHOW - Get single product
app.get('/products/:id', (req, res) => {
  const product = products.find(p => p.id === Number(req.params.id));
  if (!product) return res.status(404).send('Not Found');
  res.json(product);
});

// UPDATE - Edit product
app.put('/products/:id', (req, res) => {
  const product = products.find(p => p.id === Number(req.params.id));
  if (!product) return res.status(404).send('Not Found');
  Object.assign(product, req.body);
  res.json(product);
});

// DELETE - Remove product
app.delete('/products/:id', (req, res) => {
  products = products.filter(p => p.id !== Number(req.params.id));
  res.status(204).send();
});

app.listen(3000, () => console.log('RESTful Product Server on port 3000'));