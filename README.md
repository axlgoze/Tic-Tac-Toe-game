# Tic-Tac-Toe

---

[Tic-Tac-Toe game ⚪](https://axlgoze.github.io/Tic-Tac-Toe-game/)

!["Tic-Tac-Toe game"](./assets/ttt.png)

A robust and visually polished implementation of the classic Tic-Tac-Toe game. This project focuses on high-quality UI/UX through CSS variables and the **BEM (Block Element Modifier)** methodology, solving the need for a lightweight, scalable, and easily customizable web-based game engine.

**Tech Stack:**
* **Languages:** HTML5, CSS3 (Modern Variables), JavaScript (ES6+).
* **Tools/Frameworks:** BEM Methodology, CSS Grid Layout, DOM Manipulation.

---

## Visual Flow Map (Architecture)

```mermaid
graph TD
    A[index.html: Game Container] --> B[main.js: Logic Engine]
    B --> C{Game State}
    C -->|Update Turn| D[game__player: Display UI]
    C -->|Handle Click| E[game__board: Grid Sync]
    E --> F{Check Conditions}
    F -- Win --> G[Winner Class Applied]
    F -- Draw --> H[Draw Class Applied]
    G & H --> I[Reset / Game Over]
```

## Design & Roadmap

CSS Variables: Centralized color management in :root for instant theme swapping.

Separation of Concerns: The DOM structure (HTML) is completely decoupled from the styling logic (CSS Variables).

Visual Feedback: Implementation of .winner and .draw classes to provide clear semantic feedback to the user.

Roadmap:

- [ ] Implement a Minimax algorithm for a Single Player AI mode.

- [ ] Add a score counter stored in localStorage.

- [ ] Create a "Dark/Light" mode toggle.

- [ ] Add sound effects for moves and victory.

## Contribution & Testing
### How to Contribute
We prioritize Clean Code and Readability.

Ensure all new components follow the .game__element naming convention.

Avoid hardcoding colors; use the established var(--name) system.

Open a PR with a clear summary of your UI or logic improvements.

## Testing
Manual: Play through all 8 winning combinations (3 horizontal, 3 vertical, 2 diagonal).

Edge Cases: Fill the board without a winner to trigger the .draw state.

Responsiveness: Test on mobile viewports to ensure the max-content board scales correctly.

## Lessons Learned

Centralized State Management:
Implemented a gameState object as the "Single Source of Truth," eliminating DOM dependency for data storage. This ensures the business logic remains predictable and the UI acts strictly as a visual representation of the internal state.

Decoupling and Pure Logic:
Separated concerns into independent layers (gameLogic, UIManager, gameState), making the victory validation engine agnostic of the rendering technology. This pattern significantly simplifies unit testing and long-term code maintenance.

Event Delegation and Optimization:
Applied event delegation on the parent container to efficiently manage interactions from child elements. This technique reduces memory overhead and streamlines the handling of cells generated dynamically through array mapping.

Synchronization and Idempotence:
Designed a rendering system that synchronizes the entire state with the DOM during every update cycle. This allows functions like the game reset to be simple and safe, ensuring visual consistency without side effects.

---
### About me
[linkedin](https://www.linkedin.com/in/axel-reyes-wd/)
