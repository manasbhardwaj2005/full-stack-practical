const snakes = { 98: 28, 95: 24, 92: 51, 83: 19, 73: 1, 69: 33, 64: 36, 59: 17, 55: 7, 52: 11, 48: 9, 46: 5, 44: 22 };
const ladders = { 8: 26, 21: 82, 43: 77, 50: 91, 54: 93, 62: 96, 66: 87, 80: 100 };
let positions = [1, 1];
let turn = 0;

const board = document.getElementById('board');
const rollBtn = document.getElementById('rollBtn');

function renderBoard() {
  board.innerHTML = '';
  for (let row = 9; row >= 0; row--) {
    for (let col = 0; col < 10; col++) {
      const num = row % 2 === 0 ? row * 10 + col + 1 : row * 10 + (10 - col);
      const cell = document.createElement('div');
      cell.className = 'cell';
      cell.textContent = num;

      if (snakes[num]) { cell.classList.add('snake'); cell.textContent += ` 🐍${snakes[num]}`; }
      if (ladders[num]) { cell.classList.add('ladder'); cell.textContent += ` 🪜${ladders[num]}`; }

      const tokens = document.createElement('div');
      if (positions[0] === num) tokens.innerHTML += '<span class="token p1"></span>';
      if (positions[1] === num) tokens.innerHTML += '<span class="token p2"></span>';
      cell.appendChild(tokens);
      board.appendChild(cell);
    }
  }
}

function playTurn() {
  const dice = Math.floor(Math.random() * 6) + 1;
  let nextPos = positions[turn] + dice;
  if (nextPos <= 100) {
    if (snakes[nextPos]) nextPos = snakes[nextPos];
    else if (ladders[nextPos]) nextPos = ladders[nextPos];
    positions[turn] = nextPos;
  }

  renderBoard();
  if (positions[turn] === 100) {
    document.getElementById('status').textContent = `Player ${turn + 1} Wins!`;
    rollBtn.disabled = true;
    return;
  }

  turn = turn === 0 ? 1 : 0;
  document.getElementById('status').textContent = `Rolled ${dice}. Player ${turn + 1}'s Turn (${turn === 0 ? 'Blue' : 'Red'})`;
}

rollBtn.addEventListener('click', playTurn);
renderBoard();