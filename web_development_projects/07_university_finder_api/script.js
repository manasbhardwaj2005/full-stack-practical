async function searchUniversities() {
  const country = document.getElementById('countryInput').value.trim();
  const tbody = document.getElementById('results');
  const msg = document.getElementById('msg');
  if (!country) return;

  tbody.innerHTML = '';
  msg.textContent = 'Fetching universities...';

  try {
    const res = await fetch(`http://universities.hipolabs.com/search?country=${encodeURIComponent(country)}`);
    const data = await res.json();
    msg.textContent = `Found ${data.length} universities.`;

    data.slice(0, 100).forEach(uni => {
      const row = `<tr>
        <td>${uni.name}</td>
        <td>${uni['state-province'] || 'N/A'}</td>
        <td><a href="${uni.web_pages[0]}" target="_blank">${uni.web_pages[0]}</a></td>
      </tr>`;
      tbody.innerHTML += row;
    });
  } catch (err) {
    msg.textContent = 'Error fetching data. (Run locally via HTTP if blocked by HTTPS mixed content).';
  }
}

document.getElementById('searchBtn').addEventListener('click', searchUniversities);