const board = document.getElementById("board");
const rollBtn = document.getElementById("rollBtn");
const dice = document.getElementById("dice");
const turn = document.getElementById("turn");
const message = document.getElementById("message");

// Snakes and ladders
const snakes = {
    99: 54,
    70: 55,
    52: 42,
    25: 2,
    95: 72
};

const ladders = {
    6: 25,
    11: 40,
    60: 85,
    46: 90,
    17: 69
};

// Player positions
let positions = [0, 0];
let currentPlayer = 0;
let gameOver = false;

// Generate the board
function createBoard() {
    for (let row = 9; row >= 0; row--) {
        let numbers = [];

        for (let col = 0; col < 10; col++) {
            numbers.push(row * 10 + col + 1);
        }

        if (row % 2 === 1) {
            numbers.reverse();
        }

        numbers.forEach(number => {
            const cell = document.createElement("div");
            cell.classList.add("cell");
            cell.id = "cell-" + number;

            let content = number;

            if (snakes[number]) {
                content += " 🐍";
                cell.classList.add("snake");
            }

            if (ladders[number]) {
                content += " 🪜";
                cell.classList.add("ladder");
            }

            cell.textContent = content;
            board.appendChild(cell);
        });
    }
}

// Update player positions
function updatePlayers() {
    document.querySelectorAll(".player").forEach(player => {
        player.remove();
    });

    positions.forEach((position, index) => {
        if (position > 0) {
            const player = document.createElement("span");
            player.classList.add("player");

            player.textContent = index === 0 ? "🔴" : "🔵";

            document.getElementById("cell-" + position)
                .appendChild(player);
        }
    });
}

// Roll the dice
function rollDice() {
    if (gameOver) return;

    const value = Math.floor(Math.random() * 6) + 1;

    dice.textContent = "🎲 " + value;

    let newPosition = positions[currentPlayer] + value;

    if (newPosition > 100) {
        message.textContent = "You need an exact number to reach 100!";
    } else {
        positions[currentPlayer] = newPosition;

        // Check ladder
        if (ladders[newPosition]) {
            positions[currentPlayer] = ladders[newPosition];
            message.textContent = "Great! You climbed a ladder!";
        }

        // Check snake
        else if (snakes[newPosition]) {
            positions[currentPlayer] = snakes[newPosition];
            message.textContent = "Oh no! A snake bit you!";
        } else {
            message.textContent =
                "Player " + (currentPlayer + 1) + " moved!";
        }

        updatePlayers();

        // Check winner
        if (positions[currentPlayer] === 100) {
            message.textContent =
                "🎉 Player " + (currentPlayer + 1) + " Wins!";
            turn.textContent = "Game Over!";
            gameOver = true;
            rollBtn.disabled = true;
            return;
        }
    }

    currentPlayer = 1 - currentPlayer;

    turn.textContent =
        "Player " + (currentPlayer + 1) + "'s Turn";
}

// Button event
rollBtn.addEventListener("click", rollDice);

// Start game
createBoard();
updatePlayers();