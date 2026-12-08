
const $ = id => document.getElementById(id);

const cells = [...document.querySelectorAll('.box')];

const WIN_LINES = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

let board = Array(9).fill('');
let currentPlayer = 'X';
let gameOver = false;
let thinking = false;
let winningLine = [];
let computerTimer = null;
let roundVersion = 0;

const emptyStats = () => ({
    X: 0,
    O: 0,
    draws: 0,
    history: []
});

function loadStats() {
    try {
        const saved = JSON.parse(
            localStorage.getItem('tic-tac-toe.stats.v1')
        );

        return saved && typeof saved === 'object'
            ? saved
            : {};
    } catch {
        return {};
    }
}

let statistics = loadStats();

function modeKey() {
    return $('mode').value === 'pvp'
        ? 'pvp'
        : `computer-${$('difficulty').value}`;
}

function getStats() {
    const key = modeKey();

    if (!statistics[key]) {
        statistics[key] = emptyStats();
    }

    return statistics[key];
}

function saveStats() {
    try {
        localStorage.setItem(
            'tic-tac-toe.stats.v1',
            JSON.stringify(statistics)
        );
    } catch {
        // Statistics remain available during this session.
    }
}

function getWinner(state) {
    for (const line of WIN_LINES) {
        const [a, b, c] = line;

        if (
            state[a] &&
            state[a] === state[b] &&
            state[a] === state[c]
        ) {
            return {
                player: state[a],
                line
            };
        }
    }

    return null;
}

function availableMoves(state) {
    return state
        .map((value, index) => value === '' ? index : -1)
        .filter(index => index !== -1);
}

function minimax(state, maximizing, depth = 0) {
    const winner = getWinner(state);

    if (winner?.player === 'O') {
        return 10 - depth;
    }

    if (winner?.player === 'X') {
        return depth - 10;
    }

    const moves = availableMoves(state);

    if (!moves.length) {
        return 0;
    }

    let best = maximizing ? -Infinity : Infinity;

    for (const move of moves) {
        state[move] = maximizing ? 'O' : 'X';

        const score = minimax(
            state,
            !maximizing,
            depth + 1
        );

        state[move] = '';

        best = maximizing
            ? Math.max(best, score)
            : Math.min(best, score);
    }

    return best;
}

function optimalMove(state) {
    let bestScore = -Infinity;
    let bestMove = null;

    for (const move of availableMoves(state)) {
        state[move] = 'O';

        const score = minimax(state, false);

        state[move] = '';

        if (score > bestScore) {
            bestScore = score;
            bestMove = move;
        }
    }

    return bestMove;
}

function randomMove(state) {
    const moves = availableMoves(state);

    return moves.length
        ? moves[Math.floor(Math.random() * moves.length)]
        : null;
}

function chooseComputerMove() {
    const difficulty = $('difficulty').value;
    const state = [...board];

    if (difficulty === 'easy') {
        return randomMove(state);
    }

    if (
        difficulty === 'medium' &&
        Math.random() < 0.45
    ) {
        return randomMove(state);
    }

    return optimalMove(state);
}

function renderBoard() {
    cells.forEach((cell, index) => {
        const value = board[index];

        cell.textContent = value;

        cell.classList.toggle('x', value === 'X');
        cell.classList.toggle('o', value === 'O');

        cell.classList.toggle(
            'winner',
            winningLine.includes(index)
        );

        cell.disabled =
            gameOver ||
            thinking ||
            value !== '';

        const row = Math.floor(index / 3) + 1;
        const column = index % 3 + 1;

        cell.setAttribute(
            'aria-label',
            `Row ${row}, Column ${column}, ${value || 'empty'}`
        );
    });

    $('play-again').disabled = !gameOver;
}

function renderStats() {
    const stats = getStats();

    const total =
        stats.X +
        stats.O +
        stats.draws;

    $('x-score').textContent = stats.X;
    $('o-score').textContent = stats.O;
    $('draw-score').textContent = stats.draws;
    $('total-games').textContent = total;

    $('score-mode').textContent =
        $('mode').value === 'pvp'
            ? 'Player vs Player'
            : `Computer — ${$('difficulty').value}`;

    $('round-label').textContent =
        `ROUND ${gameOver ? total : total + 1}`;

    const history = $('history');

    history.replaceChildren();

    if (!stats.history.length) {
        const empty = document.createElement('p');

        empty.className = 'empty-history';
        empty.textContent = 'No completed games yet.';

        history.appendChild(empty);
        return;
    }

    for (const record of stats.history) {
        const item = document.createElement('div');

        item.className = 'history-item';

        if (record.result === 'X') {
            item.classList.add('x-win');
        }

        if (record.result === 'O') {
            item.classList.add('o-win');
        }

        const title = document.createElement('strong');

        title.textContent =
            record.result === 'draw'
                ? 'Draw'
                : record.result === 'O' &&
                  $('mode').value === 'computer'
                    ? 'Computer wins'
                    : `Player ${record.result} wins`;

        const date = document.createElement('small');

        date.textContent =
            new Date(record.date).toLocaleString();

        item.append(title, date);
        history.appendChild(item);
    }
}

function finishGame(result) {
    if (gameOver) return;

    gameOver = true;
    thinking = false;

    const stats = getStats();

    if (result === 'draw') {
        stats.draws++;

        $('status').textContent = "It's a draw!";
    } else {
        stats[result]++;

        $('status').textContent =
            result === 'O' &&
            $('mode').value === 'computer'
                ? 'Computer wins!'
                : `Player ${result} wins!`;
    }

    stats.history.unshift({
        result,
        date: Date.now()
    });

    stats.history = stats.history.slice(0, 10);

    saveStats();
    renderStats();
    renderBoard();
}

function computerTurn() {
    thinking = true;

    $('status').textContent = 'Computer is thinking...';

    renderBoard();

    const version = roundVersion;

    computerTimer = setTimeout(() => {
        if (
            version !== roundVersion ||
            gameOver ||
            $('mode').value !== 'computer' ||
            currentPlayer !== 'O'
        ) {
            return;
        }

        const move = chooseComputerMove();

        thinking = false;

        if (move !== null) {
            makeMove(move);
        }
    }, 450);
}

function makeMove(index) {
    if (
        gameOver ||
        !Number.isInteger(index) ||
        index < 0 ||
        index > 8 ||
        board[index]
    ) {
        return;
    }

    board[index] = currentPlayer;

    const winner = getWinner(board);

    if (winner) {
        winningLine = winner.line;

        finishGame(winner.player);
        return;
    }

    if (!availableMoves(board).length) {
        finishGame('draw');
        return;
    }

    currentPlayer =
        currentPlayer === 'X' ? 'O' : 'X';

    $('status').textContent =
        `Player ${currentPlayer}'s turn`;

    renderBoard();

    if (
        $('mode').value === 'computer' &&
        currentPlayer === 'O'
    ) {
        computerTurn();
    }
}

function resetRound() {
    clearTimeout(computerTimer);

    roundVersion++;

    board = Array(9).fill('');
    currentPlayer = 'X';
    gameOver = false;
    thinking = false;
    winningLine = [];

    $('status').textContent = "Player X's turn";

    renderStats();
    renderBoard();
}

function updateMode() {
    const computer = $('mode').value === 'computer';

    $('difficulty-container').hidden = !computer;

    $('opponent-name').textContent =
        computer ? 'Computer' : 'Player O';

    $('opponent-description').textContent =
        computer ? 'AI opponent' : 'Second turn';

    resetRound();
}

cells.forEach(cell => {
    cell.addEventListener('click', () => {
        if (gameOver || thinking) return;

        if (
            $('mode').value === 'computer' &&
            currentPlayer === 'O'
        ) {
            return;
        }

        makeMove(Number(cell.dataset.index));
    });
});

$('mode').addEventListener('change', updateMode);

$('difficulty').addEventListener(
    'change',
    resetRound
);

$('play-again').addEventListener(
    'click',
    resetRound
);

$('reset-game').addEventListener(
    'click',
    resetRound
);

$('clear-stats').addEventListener('click', () => {
    if (!confirm('Clear statistics for this game mode and difficulty?')) {
        return;
    }

    statistics[modeKey()] = emptyStats();

    saveStats();
    resetRound();
});

updateMode();
