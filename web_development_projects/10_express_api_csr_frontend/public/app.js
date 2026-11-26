async function loadProducts() {
  const res = await fetch('/api/products');
  const products = await res.json();
  const container = document.getElementById('productList');
  container.innerHTML = products.map(p => `
    <div class="product-card">
      <strong>${p.name}</strong> - $${p.price} (Rating: ${p.rating}/5)
    </div>
  `).join('');
}

document.getElementById('productForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  await fetch('/api/products', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: document.getElementById('name').value,
      price: document.getElementById('price').value,
      rating: document.getElementById('rating').value
    })
  });
  e.target.reset();
  loadProducts();
});

loadProducts();