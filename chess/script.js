// ============================
// CREATE BOARD + LABELS
// ============================

const board = document.getElementById("board");
const letters = ["A","B","C","D","E","F","G","H"];

for (let y = 8; y >= 1; y--) {
  for (let x = 1; x <= 8; x++) {

    let cell = document.createElement("div");
    cell.id = `${x}_${y}`;
    cell.classList.add("cell");

    if ((x + y) % 2 === 0) cell.classList.add("white");
    else cell.classList.add("black");

    // numbers
    if (x === 1) {
      let num = document.createElement("span");
      num.innerText = y;
      num.classList.add("coord-number");
      cell.appendChild(num);
    }

    // letters
    if (y === 1) {
      let letter = document.createElement("span");
      letter.innerText = letters[x - 1];
      letter.classList.add("coord-letter");
      cell.appendChild(letter);
    }

    board.appendChild(cell);
  }
}

// ============================
// TURN SYSTEM
// ============================

let currentTurn = "white";
let selectedCell = null;

// ============================
// PIECES DATA
// ============================

const pieces = {

  // WHITE
  "1_2": { symbol: "♙", color: "white" },
  "2_2": { symbol: "♙", color: "white" },
  "3_2": { symbol: "♙", color: "white" },
  "4_2": { symbol: "♙", color: "white" },
  "5_2": { symbol: "♙", color: "white" },
  "6_2": { symbol: "♙", color: "white" },
  "7_2": { symbol: "♙", color: "white" },
  "8_2": { symbol: "♙", color: "white" },

  "1_1": { symbol: "♖", color: "white" },
  "2_1": { symbol: "♘", color: "white" },
  "3_1": { symbol: "♗", color: "white" },
  "4_1": { symbol: "♕", color: "white" },
  "5_1": { symbol: "♔", color: "white" },
  "6_1": { symbol: "♗", color: "white" },
  "7_1": { symbol: "♘", color: "white" },
  "8_1": { symbol: "♖", color: "white" },

  // BLACK
  "1_7": { symbol: "♟", color: "black" },
  "2_7": { symbol: "♟", color: "black" },
  "3_7": { symbol: "♟", color: "black" },
  "4_7": { symbol: "♟", color: "black" },
  "5_7": { symbol: "♟", color: "black" },
  "6_7": { symbol: "♟", color: "black" },
  "7_7": { symbol: "♟", color: "black" },
  "8_7": { symbol: "♟", color: "black" },

  "1_8": { symbol: "♜", color: "black" },
  "2_8": { symbol: "♞", color: "black" },
  "3_8": { symbol: "♝", color: "black" },
  "4_8": { symbol: "♛", color: "black" },
  "5_8": { symbol: "♚", color: "black" },
  "6_8": { symbol: "♝", color: "black" },
  "7_8": { symbol: "♞", color: "black" },
  "8_8": { symbol: "♜", color: "black" }
};

// ============================
// PLACE PIECES
// ============================

for (let id in pieces) {
  let cell = document.getElementById(id);
  cell.innerHTML += pieces[id].symbol;
  cell.setAttribute("data-color", pieces[id].color);
}

// ============================
// PAWN MOVES
// ============================

function getValidMoves(cell) {

  let [x, y] = cell.id.split("_").map(Number);
  let piece = cell.innerText.trim();

  let moves = [];

  // WHITE PAWN
  if (piece === "♙") {

    let f1 = document.getElementById(`${x}_${y + 1}`);
    let f2 = document.getElementById(`${x}_${y + 2}`);

    if (f1 && f1.innerText.trim() === "") moves.push(f1.id);
    if (y === 2 && f1 && f1.innerText.trim() === "" && f2 && f2.innerText.trim() === "")
      moves.push(f2.id);

    let left = document.getElementById(`${x - 1}_${y + 1}`);
    let right = document.getElementById(`${x + 1}_${y + 1}`);

    if (left && left.getAttribute("data-color") === "black") moves.push(left.id);
    if (right && right.getAttribute("data-color") === "black") moves.push(right.id);
  }

  // BLACK PAWN
  if (piece === "♟") {

    let f1 = document.getElementById(`${x}_${y - 1}`);
    let f2 = document.getElementById(`${x}_${y - 2}`);

    if (f1 && f1.innerText.trim() === "") moves.push(f1.id);
    if (y === 7 && f1 && f1.innerText.trim() === "" && f2 && f2.innerText.trim() === "")
      moves.push(f2.id);

    let left = document.getElementById(`${x - 1}_${y - 1}`);
    let right = document.getElementById(`${x + 1}_${y - 1}`);

    if (left && left.getAttribute("data-color") === "white") moves.push(left.id);
    if (right && right.getAttribute("data-color") === "white") moves.push(right.id);
  }

  return moves;
}

// ============================
// CLICK SYSTEM
// ============================

document.querySelectorAll(".cell").forEach(cell => {

  cell.addEventListener("click", function () {

    const pieceColor = this.getAttribute("data-color");

    // SELECT
    if (!selectedCell) {
      if (this.innerText.trim() !== "" && pieceColor === currentTurn) {
        selectedCell = this;
        this.classList.add("selected");
      }
      return;
    }

    // CHANGE SELECTION
    if (this.innerText.trim() !== "" && pieceColor === currentTurn) {
      selectedCell.classList.remove("selected");
      selectedCell = this;
      this.classList.add("selected");
      return;
    }

    let validMoves = getValidMoves(selectedCell);

    if (!validMoves.includes(this.id)) {
      selectedCell.classList.remove("selected");
      selectedCell = null;
      return;
    }

    // CAPTURE
    if (this.innerText.trim() !== "") {
      let capturedPiece = this.innerText.trim();

      if (currentTurn === "white") {
        document.getElementById("white-captured").innerHTML += capturedPiece;
      } else {
        document.getElementById("black-captured").innerHTML += capturedPiece;
      }
    }

    // MOVE
    this.innerHTML = selectedCell.innerHTML;
    this.setAttribute("data-color", selectedCell.getAttribute("data-color"));

    selectedCell.innerHTML = "";
    selectedCell.removeAttribute("data-color");

    selectedCell.classList.remove("selected");
    selectedCell = null;

    // SWITCH TURN
    currentTurn = currentTurn === "white" ? "black" : "white";
    document.getElementById("turn").innerText =
      currentTurn === "white" ? "White's Turn" : "Black's Turn";
  });

});