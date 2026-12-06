//Game State variables tracking mode, a retry flag, sequences and level
		let strictMode = false;
		let powerOn = false;
		let retryCurrentLevel = false;
		const sequence = [];
		let userSequence = [];
		let level = 1;

// Cached DOM references for level display, power button, strict checkbox, and Simon buttons
		const levelCount = document.querySelector('.level-count');
        const powerBtn = document.getElementById('power-btn');
		const strictCheckbox = document.getElementById('strict-mode');
		const simonButtons = document.getElementById('.simon-btn');

        // Returns a Promise that resolves 1000 seconds
        function delay(ms) {
            return new Promise((resolve) => {
                setTimeout (resolve, ms);
            });
        }

        // Waits 1000ms using the delay Promise before starting the next round
        async function advanceToNextRound() {
            await delay(1000);
            nextRound();
        }

// function shows the pop-up modal with a custom message text and image, and wires Ok to hide it
		function showPopup(message, imagePath) {
			const modal = document.getElementById("popup-modal");
			const popupImg = document.getElementById("popup-img");
			const popupText = document.getElementById("popup-text");
			const closeBtn = document.getElementById("popup-close-btn");

			// this part Hides the pop-up modal when the user clicks Ok
			popupText.textContent = message;
			popupImg.src = imagePath;
			modal.style.display = "flex";

			closeBtn.onclick = () => {
				modal.style.display = "none";
				if (retryCurrentLevel) {
					retryCurrentLevel = false;
					userSequence = [];
					powerBtn.textContent = "Stop";
					playSequence();
				}
			};
		}

		// Resets  sequences and taken back to square 1, starts the first round, and updates button disabled states
		// setting sequence.length = 0 clears all items out of sequence and userSequence before resetting or starting a round, and because sequence is a const array, .length = 0 empties it in place without reassigning the variable.
		function startGame() {
			sequence.length = 0;
			userSequence.length = 0;
			level = 1;
			levelCount.textContent = level;
			nextRound();
			document.getElementById("start-btn").disabled = true;
			document.getElementById("power-btn").disabled = false;
		}

		//new random step will be added to the sequence and plays the full sequence
		function nextRound() {
			addToSequence();
			playSequence();
		}

		//addtoSequence() generates random number from 1 to 7, sequence.push(randomColor) adds a new step into every end of sequence, causing the pattern grow by 1 move each round
		function addToSequence() {
			const randomColor = Math.floor(Math.random() * 7) + 1;
			sequence.push(randomColor);
		}

		// playSequence() starts i at 0 and uses setInterval to call highlightButton(sequence[i]), stepping through the pattern 1 move at a time.
		function playSequence() {
			let i = 0;
			const intervalId = setInterval(() => {
				highlightButton(sequence[i]);
				i++;
				// If all steps in the sequence have been shown, stop the interval and enable input
				//setInterval keeps repeating the function every second until stopped, clearInterval(intervalId) stops it after all items in sequence are shown
				if (i >= sequence.length) {
					clearInterval(intervalId);
					enableButtons();
				}
			}, 1000);
		}

		// Handles a player clicking a Simon button, validates input, and advances or ends the round
		function handleClick(button) {
			// If the game power is turned off, ignore button clicks
			if (!powerOn) return;

			// If the user's sequence does not match the target sequence so far
			// Button.getAttribute("data-color") grabs data-color value from the clicked button so handleClick knows which button was selected, to record in userSequence and highlight.
			// Number(userColor) convert data-color string into a number, and .push() adds to userSequence so it tracks player clicks in order to compare them to sequence.
			// highlightButton() is called to visually indicate which button was clicked by the player
			    const userColor = button.getAttribute("data-color");
				userSequence.push(Number(userColor));
				highlightButton(userColor);

				if(!checkSequence()) {
				//Strict mode is enabled, game starts over and a popup message will appear
				//Setting levelCount.textContent = "-" clears the active level number back to the dash where game powers off or resets so the display shows an inactive state.
				//Setting retryCurrentLevel = false; clears retry flag so the game leaves retry mode and goes back to regular flow.
					if (strictMode) {
						const finalScore = level;
						powerOn = false;
						retryCurrentLevel = false;
						sequence.length = 0;
						userSequence = [];
						level = 1;
						levelCount.textContent = "-";
						disableButtons();
			            showPopup(
							`Its Ok! You tried! lets go back to FYE.\nFINAL SCORE: ${finalScore}`, "images/GameOver.jpg"
						);
				// Else (if strict mode is turned off)  it will show the motivation popup, the player will be prompted to retry the current level, and the game will not reset to Level 1. the userSequence is cleared so that the player can try again from the beginning of the current level's sequence which makes retryCurrentLevel = true.
				// powerBtn.textContent = \"Retry\"; updates button label so player can retry and powerBtn.disabled = false; ensures that the button is enabled and clickable
				// document.getElementById('start-btn') grabs element with ID start-btn from the DOM so the script controls when start button is enabled or disabled
				} else {
					retryCurrentLevel = true;
					userSequence = [];
					powerBtn.textContent = "Retry";
					powerBtn.disabled = false;
					disableButtons();
					showPopup(
						`Almost! Please try again from this level.\nFINAL SCORE: ${level}`, "images/Motivation.jpg"
					);
					userSequence = [];
					retryCurrentLevel = true;
					document.getElementById('start-btn')
                   .addEventListener('click', () => {
                   playSequence();
				})
				}
				// else if the user has matched every step and completed the full sequence for that level
				// levelCount points to level-count element in the DOM, and setting it as .textContent = level which updates the on-screen whenever the level changes
				} else if (userSequence.length === sequence.length) {
					userSequence = [];
					level++;
					levelCount.textContent = level;
				//If level is 19 or below, start a new round after a 1 second pause
				//advanceToNextRound(), pauses a game for 1 second after the round then starts the nextround by calling nextRound()
					if (level <= 19) {
						advanceToNextRound();
                    // Else (player passed level 19), show the win popup and restart the game
					} else {
						showPopup(`Congratulations! You won!\nFINAL SCORE: ${level}`, "images/Congrats.jpg");
						startGame();
					}
				}
			}
		
// Compares each entry in userSequence against sequence and returns false on any mismatch
		function checkSequence() {
			for (let i = 0; i < userSequence.length; i++) {
			// If a user pick does not match the target sequence at index i, it returns false
				if (userSequence[i] !== sequence[i]) {
					return false;
				}
			}
			return true;
		}

		// highlightButton() takes a color value and uses document.querySelector(\[data-color="${color}"]`)`to grab the matching button element so it can temporarily highlight it
		function highlightButton(color) {
			const button = document
			.querySelector(`[data-color="${color}"]`);
		//if color is 1 highlight pink
			if (Number(color) == 1) {
				button.style.backgroundColor = 'pink';
			}
		//if color is 2 highlight black
			else if (Number(color) == 2) {
				button.style.backgroundColor = 'black';
			}
		//if color is 3 highlight white
			else if (Number(color) == 3) {
				button.style.backgroundColor = 'white';
			}
		//if color is 4 highlight turquoise
			else if (Number(color) == 4) {
				button.style.backgroundColor = 'turquoise';
			}
		//if color is 5 highlight indigo
			else if (Number(color) == 5) {
				button.style.backgroundColor = 'indigo';
			}
		//if color is 6 highlight purple
			else if (Number(color) == 6) {
				button.style.backgroundColor = 'purple';
			}
		//if color is 7 highlight green
			else if (Number(color) == 7) {
				button.style.backgroundColor = 'green';
			}
            // after highlightButton() flashes a button with an inline color, button.attributes.removeNamedItem('style') removes that style attribute so that buttoms returns to their default CSS styling after 300ms.
			setTimeout(() => {
				button.attributes.removeNamedItem('style');
			}, 300);
		}

		//enableButtons() selects every .simon-btn element on the pages and loops through them with forEach(), calling a removeAttribute('disabled) so the player can click the buttons
		function enableButtons() {
			const buttons = document
			.querySelectorAll('.simon-btn');
			buttons.forEach(button => 
			button.removeAttribute('disabled'));
		}

		//disableButtons() selects every .simon-btn element on the pages and loops through them with forEach(), calling a setAttribute('disabled', 'true') so the player cannot click the buttons
		function disableButtons() {
			const buttons = document
			.querySelectorAll('.simon-btn');
			buttons.forEach(button => 
			button.setAttribute('disabled', 'true'));
		}

		// Toggles strictMode boolean when the Strict Mode checkbox changes
		function toggleStrictMode() {
			strictMode = !strictMode;
		}

		// When powerOn toggles true, this block calls startGame() unlocking the board buttons with enableButtons(), enabling the #start-btn for the player to begin.
		function togglePower() {
			powerOn = !powerOn;
			if (powerOn) {
				startGame();
				enableButtons();
				document.getElementById("start-btn")
				.disabled = false;
			// Else (powerOn switches to false), it clear userSequence, disable buttons, and disable #start-btn so that nothing can be clicked when the game is powerred off.
			} else {
				userSequence = [];
				disableButtons();
				document.getElementById("start-btn")
				.disabled = true;
			}
		}