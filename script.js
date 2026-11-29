
 // ==============================
 // XO CLASH - JAVASCRIPT
 // ==============================

const cells = document.querySelectorAll(".cell");

const statusText = document.getElementById("status");

const xScoreDisplay = document.getElementById("xScore");
const oScoreDisplay = document.getElementById("oScore");

const xCard = document.getElementById("xCard");
const oCard = document.getElementById("oCard");

const restartBtn = document.getElementById("restartBtn");
const newGameBtn = document.getElementById("newGameBtn");

// Game Variables

let currentPlayer = "X";
let gameActive = true;

let board = ["", "", "", "", "", "", "", "", ""];

let xScore = 0;
let oScore = 0;

// Winning Combinations

const winningConditions = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],

    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],

    [0, 4, 8],
    [2, 4, 6]
];

// Cell Click Events

cells.forEach(cell => {
    cell.addEventListener("click", () => {

        const index = Number(cell.dataset.index);

        if (board[index] !== "" || !gameActive) {
            return;
        }

        makeMove(cell, index);

    });
});

// Make Move

function makeMove(cell, index) {

    board[index] = currentPlayer;

    cell.textContent = currentPlayer;
    cell.classList.add(currentPlayer.toLowerCase());

    cell.disabled = true;

    checkWinner();

}

// Check Winner

function checkWinner() {

    let winningCombination = null;

    for (let combination of winningConditions) {

        const [a, b, c] = combination;

        if (
            board[a] !== "" &&
            board[a] === board[b] &&
            board[b] === board[c]
        ) {

            winningCombination = combination;
            break;

        }

    }

    if (winningCombination) {

        gameActive = false;

        winningCombination.forEach(index => {
            cells[index].classList.add("winner");
        });

        if (currentPlayer === "X") {

            xScore++;
            xScoreDisplay.textContent = xScore;

        } else {

            oScore++;
            oScoreDisplay.textContent = oScore;

        }

        statusText.textContent = `Player ${currentPlayer} wins!`;

        return;

    }

    // Check Draw

    if (!board.includes("")) {

        gameActive = false;
        statusText.textContent = "It's a draw!";

        return;

    }

    // Switch Player

    currentPlayer = currentPlayer === "X" ? "O" : "X";

    updateTurn();

}

// Update Turn

function updateTurn() {

    statusText.textContent = `Player ${currentPlayer}'s turn`;

    statusText.style.color =
        currentPlayer === "X" ? "#e6a9bd" : "#e8bd91";

    xCard.classList.toggle("active", currentPlayer === "X");
    oCard.classList.toggle("active", currentPlayer === "O");

}

// Restart Round

function restartGame() {

    board = ["", "", "", "", "", "", "", "", ""];

    currentPlayer = "X";
    gameActive = true;

    cells.forEach(cell => {

        cell.textContent = "";
        cell.disabled = false;

        cell.classList.remove(
            "x",
            "o",
            "winner"
        );

    });

    updateTurn();

}

// New Game

function newGame() {

    xScore = 0;
    oScore = 0;

    xScoreDisplay.textContent = "0";
    oScoreDisplay.textContent = "0";

    restartGame();

}

// Button Events

restartBtn.addEventListener("click", restartGame);

newGameBtn.addEventListener("click", newGame);

// Initialize

updateTurn();
