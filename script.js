/* first path is to declare the required variables for this game*/
const gameHeader = "Escape the Dark Forest"

function gameHead() {
    const headerElement = document.getElementById("game_header");
    headerElement.textContent = gameHeader;
}

// Call gameHead when page loads
document.addEventListener("DOMContentLoaded", () => {
  gameHead();
});

const storyText = document.getElementById("story-text");
const choicesDiv = document.getElementById("choices");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");

let currentState = "start";
// Tracks if user should click Next
let waitingNext = false; 
