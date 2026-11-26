const express = require('express');
const app = express();

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));

const messages = [];

// 1. GET Home
app.get('/', (req, res) => res.render('index', { title: 'Home', messages }));

// 2. GET About
app.get('/about', (req, res) => res.render('index', { title: 'About Us', messages }));

// 3. GET Contact Form
app.get('/contact', (req, res) => res.render('index', { title: 'Contact', messages }));

// 4. POST Contact Form Submission
app.post('/contact', (req, res) => {
  messages.push({ user: req.body.username, text: req.body.message });
  res.redirect('/messages');
});

// 5. GET All Submitted Messages
app.get('/messages', (req, res) => res.render('index', { title: 'Messages', messages }));

// 6. POST Clear Messages
app.post('/clear', (req, res) => {
  messages.length = 0;
  res.redirect('/');
});

app.listen(3000, () => console.log('Server running on http://localhost:3000'));