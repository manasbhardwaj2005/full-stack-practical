const express = require('express');
const mongoose = require('mongoose');
const Product = require('./models/Product');
const app = express();

app.use(express.json());

mongoose.connect('mongodb://127.0.0.1:27017/storeDB')
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error(err));

// CREATE
app.post('/products', async (req, res) => {
  const product = await Product.create(req.body);
  res.status(201).json(product);
});

// READ ALL
app.get('/products', async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

// READ ONE
app.get('/products/:id', async (req, res) => {
  const product = await Product.findById(req.params.id);
  res.json(product);
});

// UPDATE
app.put('/products/:id', async (req, res) => {
  const updated = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updated);
});

// DELETE
app.delete('/products/:id', async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.status(204).send();
});

app.listen(3000, () => console.log('MongoDB CRUD Server running on port 3000'));