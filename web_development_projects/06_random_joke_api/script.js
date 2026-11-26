async function fetchJoke() {
  const setupEl = document.getElementById('setup');
  const punchlineEl = document.getElementById('punchline');
  setupEl.textContent = 'Loading...';
  punchlineEl.textContent = '';

  try {
    const res = await fetch('https://official-joke-api.appspot.com/random_joke');
    const data = await res.json();
    setupEl.textContent = data.setup;
    punchlineEl.textContent = data.punchline;
  } catch (err) {
    setupEl.textContent = 'Failed to fetch joke. Try again.';
  }
}

document.getElementById('jokeBtn').addEventListener('click', fetchJoke);