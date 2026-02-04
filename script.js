const cells = document.querySelectorAll('.cell');
const status = document.getElementById('status');
const resetButton = document.getElementById('reset');

let board = Array(9).fill(null);
let turn = 'X';

function checkWinner() {
  const winCombos = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
  ];
  for (const combo of winCombos) {
    const [a,b,c] = combo;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a];
    }
  }
  return board.includes(null) ? null : 'Draw';
}

function handleClick(e) {
  const index = e.target.dataset.index;
  if (!board[index]) {
    board[index] = turn;
    e.target.textContent = turn;
    const winner = checkWinner();
    if (winner) {
      status.textContent = winner === 'Draw' ? "Égalité !" : `${winner} a gagné !`;
      cells.forEach(cell => cell.removeEventListener('click', handleClick));
    } else {
      turn = turn === 'X' ? 'O' : 'X';
      status.textContent = `C'est au tour de ${turn}`;
    }
  }
}

cells.forEach(cell => cell.addEventListener('click', handleClick));

resetButton.addEventListener('click', () => {
  board.fill(null);
  cells.forEach(cell => cell.textContent = '');
  turn = 'X';
  status.textContent = "C'est au tour de X";
  cells.forEach(cell => cell.addEventListener('click', handleClick));
});

status.textContent = "C'est au tour de X";
