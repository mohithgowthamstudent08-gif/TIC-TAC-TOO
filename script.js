const board = document.getElementById('board');
const statusText = document.getElementById('status');
const overlay = document.getElementById('overlay');
const resultText = document.getElementById('resultText');
const newGameBtn = document.getElementById('newGameBtn');

let currentPlayer = 'X';
let gameState = Array(9).fill("");
let gameActive = true;

const winningConditions = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6]
];

function createBoard() {
  board.innerHTML = '';
  gameState.forEach((_, index) => {
    const cell = document.createElement('div');
    cell.classList.add('cell');
    cell.setAttribute('data-index', index);
    cell.addEventListener('click', handleCellClick);
    board.appendChild(cell);
  });
}

function handleCellClick(e) {
  const index = e.target.getAttribute('data-index');

  if (gameState[index] !== '' || !gameActive) return;

  gameState[index] = currentPlayer;
  e.target.textContent = currentPlayer;

  checkWinner();
}

function checkWinner() {
  let roundWon = false;

  for (let condition of winningConditions) {
    const [a, b, c] = condition;
    if (gameState[a] && gameState[a] === gameState[b] && gameState[a] === gameState[c]) {
      roundWon = true;
      break;
    }
  }

  if (roundWon) {
    showResult(`Player ${currentPlayer} Wins!`);
    return;
  }

  if (!gameState.includes("")) {
    showResult("It's a Draw!");
    return;
  }

  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
  statusText.textContent = `Player ${currentPlayer}'s turn`;
}

function showResult(message) {
  resultText.textContent = message;
  overlay.style.display = 'flex';
  gameActive = false;
}

function restartGame() {
  currentPlayer = 'X';
  gameState = Array(9).fill("");
  gameActive = true;
  statusText.textContent = "Player X's turn";
  overlay.style.display = 'none';
  createBoard();
}

newGameBtn.addEventListener('click', restartGame);

createBoard();