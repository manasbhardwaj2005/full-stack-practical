document.body.style.display = 'flex';
document.body.style.justifyContent = 'center';
document.body.style.alignItems = 'center';
document.body.style.height = '100vh';
document.body.style.margin = '0';

const board = document.createElement('div');
board.style.display = 'grid';
board.style.gridTemplateColumns = 'repeat(8, 60px)';
board.style.gridTemplateRows = 'repeat(8, 60px)';
board.style.border = '4px solid #333';

const initialPieces = {
  0: ['♜','♞','♝','♛','♚','♝','♞','♜'],
  1: Array(8).fill('♟'),
  6: Array(8).fill('♙'),
  7: ['♖','♘','♗','♕','♔','♗','♘','♖']
};

for (let row = 0; row < 8; row++) {
  for (let col = 0; col < 8; col++) {
    const square = document.createElement('div');
    const isDark = (row + col) % 2 === 1;

    square.style.width = '60px';
    square.style.height = '60px';
    square.style.backgroundColor = isDark ? '#769656' : '#eeeed2';
    square.style.display = 'flex';
    square.style.justifyContent = 'center';
    square.style.alignItems = 'center';
    square.style.fontSize = '36px';
    square.style.userSelect = 'none';

    if (initialPieces[row]) {
      square.textContent = initialPieces[row][col];
    }
    board.appendChild(square);
  }
}
document.body.appendChild(board);