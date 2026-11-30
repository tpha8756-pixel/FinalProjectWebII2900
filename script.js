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

		// a random number will be appended from 1 to 7 onto the target sequence array
		function addToSequence() {
			const randomColor = Math.floor(Math.random() * 7) + 1;
			sequence.push(randomColor);
		}

		// Highlights each item in sequence one per second, then re-enables the buttons
		function playSequence() {
			let i = 0;
			const intervalId = setInterval(() => {
				highlightButton(sequence[i]);
				i++;
				// If all steps in the sequence have been shown, stop the interval and enable input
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
				const userColor = button.getAttribute("data-color");
				userSequence.push(Number(userColor));
				highlightButton(userColor);

				if(!checkSequence()) {
				//Strict mode is enabled, game starts over and a popup message will appear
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
				// Else (if strict mode is turned off) it shows the motivation popup, clear the userSequence and mark retryCurrentLevel
				} else {
					retryCurrentLevel = true;
					userSequence = [];
					powerBtn.textContent = "Retry";
					powerBtn.disbaled = false;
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
				} else if (userSequence.length === sequence.length) {
					userSequence = [];
					level++;
					levelCount.textContent = level;
				//If level is 19 or below, start a new round after a 1 second pause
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
			// If a user pick does not match the target sequence at index i, return false
				if (userSequence[i] !== sequence[i]) {
					return false;
				}
			}
			return true;
		}

		// Temporarily sets a button's background color based on its number (1-6), then clears inline style
		function highlightButton(color) {
			const button = document
			.querySelector(`[data-color="${color}"]`);
		//if color is 1 highlight pinkblue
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
			// Removes the temporary inline style after 300ms to restore default button styling
			setTimeout(() => {
				button.attributes.removeNamedItem('style');
			}, 300);
		}

		//enables all of the buttons so the player can click them
		function enableButtons() {
			const buttons = document
			.querySelectorAll('.simon-btn');
			buttons.forEach(button => 
			button.removeAttribute('disabled'));
		}

		//disables all of the .simon-btn elements to block a player input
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

		// Flips powerOn and either starts the game or clears input and disables buttons
		function togglePower() {
			powerOn = !powerOn;
			if (powerOn) {
				startGame();
				enableButtons();
				document.getElementById("start-btn")
				.disabled = false;
			// Else (power is turned off), clear userSequence, disable buttons, and disable #start-btn
			} else {
				userSequence = [];
				disableButtons();
				document.getElementById("start-btn")
				.disabled = true;
			}
		}