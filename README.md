# Tic-Tac-Toe — Intelligent Game Arena

An interactive Tic-Tac-Toe game featuring local multiplayer, intelligent computer opponents, multiple difficulty levels, persistent statistics, and dynamic game-state management. Built using HTML5, CSS3, and vanilla JavaScript, the application integrates the Minimax algorithm to deliver optimal computer gameplay within a responsive interface.

## Live Demo

[Play Tic-Tac-Toe](https://saloni-1919.github.io/Tic-Tac-Toe-Game/)

## Overview

The application combines classic Tic-Tac-Toe gameplay with algorithm-driven computer opponents and interactive game management.

Players can compete against another player locally or challenge the computer across three difficulty levels. The application automatically detects winning combinations, handles draws, maintains game statistics, and records recent match results.

## Key Features

- Player vs Player mode
- Player vs Computer mode
- Three computer difficulty levels
- Minimax-based optimal computer opponent
- Interactive 3 × 3 game board
- Automatic turn management
- Intelligent move selection
- Automatic winner and draw detection
- Winning-cell highlighting and animations
- Protection against invalid and duplicate moves
- Prevention of moves after game completion
- Computer-turn processing indicator
- Persistent scoreboard
- Separate statistics for each game mode and difficulty
- Recent match history with timestamps
- Round restart and replay functionality
- Statistics reset functionality
- Responsive desktop, tablet, and mobile layouts
- Keyboard-accessible game controls
- Reduced-motion accessibility support

## Game Modes

### Player vs Player

Two players compete locally, alternating between X and O until a winning combination is achieved or the board results in a draw.

### Player vs Computer

Players compete against a computer-controlled opponent with three available difficulty levels.

| Difficulty | Strategy              | Behavior                                                 |
| ---------- | --------------------- | -------------------------------------------------------- |
| Easy       | Random move selection | Selects available positions randomly                     |
| Medium     | Hybrid strategy       | Combines random and optimal moves                        |
| Hard       | Minimax algorithm     | Evaluates possible game states to select an optimal move |

## Minimax Algorithm

The Hard difficulty uses the Minimax algorithm, a recursive decision-making technique commonly applied to deterministic, two-player, zero-sum games.

The algorithm explores possible future game states and evaluates outcomes to determine the best available move for the computer.

### Evaluation Strategy

| Game Outcome     | Evaluation  |
| ---------------- | ----------- |
| Computer victory | 10 − depth |
| Player victory   | depth − 10 |
| Draw             | 0           |

Depth-based scoring prioritizes faster victories and delays unavoidable defeats.

### Decision Process

1. Identify all available positions.
2. Simulate a possible computer move.
3. Recursively evaluate subsequent player and computer moves.
4. Assign scores to terminal game states.
5. Select the move with the highest evaluated outcome.

Under standard Tic-Tac-Toe rules, optimal Minimax play prevents the computer from losing.

## Game Statistics

The application maintains independent statistics for each game mode and computer difficulty.

Recorded information includes:

- Player X victories
- Player O victories
- Computer victories in computer mode
- Draws
- Total completed games
- Recent match outcomes
- Match timestamps

The ten most recent completed matches are retained for each configuration. Statistics are stored locally within the browser using the Local Storage API.

## Technology Stack

| Technology        | Purpose                                    |
| ----------------- | ------------------------------------------ |
| HTML5             | Semantic game interface                    |
| CSS3              | Styling, animations, and responsive design |
| JavaScript (ES6+) | Game logic and state management            |
| Minimax Algorithm | Intelligent computer decision-making       |
| Recursion         | Game-state evaluation                      |
| DOM API           | Dynamic interface updates                  |
| Local Storage API | Persistent game statistics                 |
| CSS Grid          | Game board and dashboard layouts           |
| Flexbox           | Component alignment                        |
| GitHub Pages      | Static application hosting                 |

## Application Architecture

```text
Player Interaction
        |
        v
Game State Management
        |
        v
Move Validation
        |
        +------------------------+
        |                        |
        v                        v
Winner Detection          Computer Opponent
        |                        |
        |                 Difficulty Selection
        |                        |
        |                 Minimax / Random
        |                        |
        +------------------------+
                    |
                    v
             Board Rendering
                    |
                    v
          Statistics & History
                    |
                    v
              Local Storage
```

## Engineering Highlights

- Recursive Minimax implementation for optimal computer decision-making.
- Depth-based evaluation of terminal game states.
- Configurable difficulty using random and optimal move-selection strategies.
- Game-state management independent of visual board rendering.
- Validation of legal moves and occupied positions.
- Automatic detection of all eight winning combinations.
- Terminal-state handling that prevents moves after game completion.
- Asynchronous computer-turn simulation.
- Timer cancellation and round-version tracking to prevent stale computer moves.
- Persistent statistics separated by game mode and difficulty.
- Dynamic scoreboard and match-history rendering.
- Event-driven interface updates using native JavaScript.
- Responsive layouts using CSS Grid, Flexbox, and media queries.
- Accessible controls with descriptive labels and visible focus indicators.
- Framework-free architecture without external runtime dependencies.

## Project Structure

```text
Tic-Tac-Toe-Game/
├── index.html
├── style.css
├── app.js
└── README.md
```

## Deployment

Tic-Tac-Toe is a lightweight, client-side web application designed for GitHub Pages hosting.

- **Hosting Platform:** GitHub Pages
- **Application Type:** Interactive Browser Game
- **Entry Point:** index.html
- **Live Application:** [Tic-Tac-Toe Game](https://saloni-1919.github.io/Tic-Tac-Toe-Game/)

**Topics:** `software-engineering`, `javascript`, `html5`, `css3`, `game-development`, `browser-game`, `tic-tac-toe`, `minimax`, `game-ai`, `algorithms`, `recursion`, `local-storage`, `state-management`, `frontend`, `responsive-design`

## Acknowledgments

`Inspired by the classic Tic-Tac-Toe game and the Minimax algorithm. Original reference materials remain the property of their respective owners.`

## Author

**Saloni Nathani | Kalvian**

- [GitHub](https://github.com/saloni-1919)
- [LinkedIn](https://www.linkedin.com/in/saloninathani)
- [Portfolio](https://saloni-1919.github.io/saloni-portfolio/)
