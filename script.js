// SINGLE SOURCE OF TRUTH
const gameState = {
  board: Array(9).fill(""),
  currentPlayer: "X",
  winner: null,
};

// DOM references
const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const resetBtn = document.getElementById("reset");

// Winning combinations
const winningPatterns = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

// RENDER FUNCTION
function render() {
  cells.forEach((cell, index) => {
    cell.textContent = gameState.board[index];
    cell.className =
      "cell w-20 h-20 bg-gray-100 hover:bg-zinc-200 border flex items-center justify-center text-3xl font-bold cursor-pointer";
  });

  const isAnyEmpty = gameState.board.includes("");

  if (gameState.winner) {
    statusText.textContent = `Winner: ${gameState.winner}`;
  } else if (isAnyEmpty) {
    statusText.textContent = `Current Player: ${gameState.currentPlayer}`;
  } else {
    statusText.textContent = "Match Tie";
  }
}

// GAME LOGIC
function checkWinner() {
  for (let pattern of winningPatterns) {
    const [a, b, c] = pattern;
    if (
      gameState.board[a] &&
      gameState.board[a] === gameState.board[b] &&
      gameState.board[a] === gameState.board[c]
    ) {
      gameState.winner = gameState.board[a];
      return;
    }
  }
}

// EVENT HANDLERS
cells.forEach((cell, index) => {
  cell.addEventListener("click", () => {
    if (gameState.board[index] || gameState.winner) return;

    gameState.board[index] = gameState.currentPlayer;
    checkWinner();
    gameState.currentPlayer = gameState.currentPlayer === "X" ? "O" : "X";

    render();
  });
});

resetBtn.addEventListener("click", () => {
  gameState.board.fill("");
  gameState.currentPlayer = "X";
  gameState.winner = null;
  render();
});

// Initial render
render();
