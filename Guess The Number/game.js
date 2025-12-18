const containerEl = document.querySelector(".container");
const btnPlayEl = document.querySelector(".btn_again");
const btnChckEl = document.querySelector(".btn_check");
const hideNumEl = document.querySelector(".hide_num");
const msgEl = document.querySelector(".message");
const inputNumEl = document.querySelector(".input_number");
const scoreEl = document.querySelector(".current_score"); 
const highScoreEl = document.querySelector(".high_score"); 

let secretNum = Math.trunc(Math.random() * 50) + 1;
let score = 20;
let highScore = 0;

console.log(secretNum); 

btnChckEl.addEventListener("click", () => {
    const guess = Number(inputNumEl.value); 

    if (!guess) {
        displayMessage("Please Enter a Number :(");
    } else if (guess === secretNum) {
        displayMessage("Congratulations! You've Won the Game :)");
        hideNumEl.textContent = secretNum;
        hideNumEl.style.width = "50%";
        containerEl.style.backgroundColor = "#60b347";

        if (score > highScore) {
            highScore = score;
            highScoreEl.textContent = highScore;
        }
    } else if (guess !== secretNum) {
        if (score > 1) {
            displayMessage(guess > secretNum ? "Too High!" : "Too Low!");
            score--;
            scoreEl.textContent = score; 
        } else {
            displayMessage("You've Lost the Game :(");
            scoreEl.textContent = 0;
            containerEl.style.backgroundColor = "#e63946"; 
        }
    }
});

btnPlayEl.addEventListener("click", () => {
    score = 20;
    secretNum = Math.trunc(Math.random() * 50) + 1;
    scoreEl.textContent = score; 
    hideNumEl.textContent = "?";
    hideNumEl.style.width = "25%";
    containerEl.style.backgroundColor = "#ddd";
    inputNumEl.value = "";
    displayMessage("Start Guessing.....");
    console.log(secretNum); 
});

const displayMessage = (message) => {
    msgEl.textContent = message;
};
