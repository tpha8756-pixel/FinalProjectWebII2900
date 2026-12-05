# Mount St. Mary College 4 Pillars / Motive Memory Game

## Overview
A web-based Simon-style memory game themed around **Mount St. Mary College’s Four Pillars** (*Community*, *Service*, *Study*, *Spiritually*) and college motto (*Doce Me Veritatem*), set against a campus backdrop (`images/DCHall.jpg`). Players watch an increasingly long sequence of illuminated buttons and repeat the exact order across up to 20 levels.

---

## How to Run & Play

### Running the Game
1. Keep all project files in the same directory:
   * `index.html`
   * `style.css`
   * `script.js`
   * `images/` (`DCHall.jpg`, `GameOver.jpg`, `Motivation.jpg`, `Congrats.jpg`)
2. Open `index.html` directly in any modern web browser (Chrome, Edge, Firefox, or Safari) or serve the folder via a local development server (such as VS Code Live Server).

### Playing the Game
1. **(Optional) Toggle Strict Mode:** Check the **Strict Mode** checkbox (`#strict-mode`) before or during play.
   * **Normal Mode (Unchecked):** Making a mistake opens a motivational pop-up (`images/Motivation.jpg`) and changes the main button to **Retry**, allowing you to replay the current level.
   * **Strict Mode (Checked):** Making a mistake immediately ends the run, displays the game-over pop-up (`images/GameOver.jpg`) with your final score, and resets the game back to Level 1.
2. **Start:** Click **Start** (`#power-btn`). The button changes to **Stop** and the board plays the first step in the sequence.
3. **Watch & Repeat:** Wait for the sequence playback to finish (buttons are locked while playing), then click the matching buttons in order.
4. **Advance & Win:** Each completed sequence increments the **Level** counter (`.level-count`) and waits 1 second before starting the next round. Completing all 20 levels triggers the victory pop-up (`images/Congrats.jpg`).
5. **Stop / Reset:** Click **Stop** at any time to end the current session and reset the board.

---

## Project Architecture & File Breakdown

### 1. `index.html` — Structure, Fonts & Controls
* **Head & Fonts:** Configures `UTF-8` character encoding, responsive viewport scaling (`width=device-width, initial-scale=1.0`), the page title, the *Balsamiq Sans* Google Font stylesheet, and links `style.css`.
* **Controls & Board (`<body>`):**
  * Styled main heading (`<h1>`).
  * **Strict Mode** toggle checkbox (`#strict-mode`).
  * 6-button game grid (`#simon-board`) where each `.simon-btn` holds a `data-color` attribute from `1` to `6`:
    1. `Community` (`.top-left`, `data-color="1"`)
    2. `Service` (`.top-right`, `data-color="2"`)
    3. `Study` (`.middle-left`, `data-color="3"`)
    4. `Spiritually` (`.middle-right`, `data-color="4"`)
    5. `Doce Me` (`.bottom-left`, `data-color="5"`)
    6. `veritatem` (`.bottom-right`, `data-color="6"`)
    7. `Mack the Knight` (`.middle-center`, `data-color="7"`)
  * Level indicator (`#level` / `.level-count`) and main Start/Retry/Stop button (`#power-btn`).
* **Pop-up Modal (`#popup-modal`):** Starts hidden (`display: none`) and contains a feedback image (`#popup-img`), status message (`#popup-text`), and **Ok** button (`#popup-close-btn`).
* **Script Inclusion:** Loads `script.js` at the bottom of `<body>` so all DOM elements are parsed before event listeners attach.

### 2. `style.css` — Layout & Color Styling
* **Layout:** Uses a vertical `flex` column on `body` horizontally centered over `images/DCHall.jpg`, while `#simon-board` arranges the 6 `.simon-btn` elements into a 2-column CSS Grid.
* **Color Styling:** Position classes from `.top-left` to `.bottom-right` assign each button's base colors, `:disabled` rules dim and lock buttons during playback, and `#start-btn, #power-btn` share button sizing, colors, hover, and disabled states.
* **Modal Styling:** Styles `#popup-modal`, `.popup-content`, `#popup-img`, `#popup-text`, and `#popup-close-btn` for end-of-round notifications.

### 3. `script.js` — Game Logic, Promises & DOM Events
* **State & DOM Caching:** Tracks `strictMode`, `powerOn`, `retryCurrentLevel`, `sequence`, `userSequence`, and `level`, and caches references to `.level-count`, `#power-btn`, `#strict-mode`, and `.simon-btn`.
* **Promise-Based Delay (`delay(ms)` & `advanceToNextRound()`):** Uses a custom `delay(ms)` function returning a `Promise` wrapped around `setTimeout`, paired with an `async`/`await` helper (`advanceToNextRound()`) to pause 1 second cleanly before advancing rounds.
* **Sequence & Validation:** `addToSequence()`, `playSequence()`, `handleClick()`, `checkSequence()`, and `highlightButton()` generate random steps (`1`–`7`), animate button highlights, lock/unlock inputs via `disableButtons()`/`enableButtons()`, and validate player clicks.
* **Pop-ups & Power Controls:** `showPopup()`, `toggleStrictMode()`, and `togglePower()` manage modal feedback, mode switching, and Start/Retry/Stop state transitions via `addEventListener`.

---

## Attributions & References
* **Game Concept & Core Simon Mechanics:** Inspired by https://www.msmc.edu/ and adapted from the GeeksforGeeks Simon Game tutorial (*Build a Simon Game using HTML, CSS & JavaScript*).
* **HTML, CSS & JavaScript References:** W3Schools documentation for CSS Grid, Flexbox, `setInterval`/`setTimeout`, Promises, and DOM manipulation (`querySelector`, `addEventListener`, `setAttribute`).
* **Typography:** *Balsamiq Sans* loaded via Google Fonts (`fonts.googleapis.com`).
* **Visual Assets:** Local campus and reaction images stored in `images/` (`DCHall.jpg`, `GameOver.jpg`, `Motivation.jpg`, `Congrats.jpg`).

---

## Statement of Originality
While the foundational Simon sequence-matching pattern was adapted from standard web tutorials (GeeksforGeeks and W3Schools documentation), the visual design, Mount St. Mary College Four Pillars & Motto theme, custom pop-up modal feedback system (`Motivation`, `GameOver`, and `Congrats` screens), non-strict level retry flow, Promise-based round delay (`delay`/`advanceToNextRound`), and code documentation were customized and implemented by the author for this project.