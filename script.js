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

/* Second path is to define an array for arranging the story step by step
depending on how i want it arranged. */
const story = {
  start: {
    text: "You wake up in the middle of nowhere, surrounded by dark trees. You want to find your way to safety.",
    nextState: "glowingPath"
  },
  glowingPath: {
    text: "You see a glowing path in the distance. Do you follow it?",
    choices: [
      { text: "Yes", nextState: "stoneGate" },
      { text: "No", nextState: "antsEnd" }
    ]
  },
  stoneGate: {
    text: "You follow the glowing path and find a stone gate. A voice whispers in the void, offering to help you.",
    nextState: "stoneGateChoice"
  },
  stoneGateChoice: {
    text: "Do you want to open the gate or listen to the voice? (Yes to open the gate, No to listen to the voice)",
    choices: [
      { text: "Yes", nextState: "riverStart" },
      { text: "No", nextState: "voidEnd" }
    ]
  },
  antsEnd: {
    text: "You remain in the void and get eaten by evil ants. Game Over.",
    isEnd: true
  },
  voidEnd: {
    text: "You followed the voice, oops! it's an endless void. Game Over.",
    isEnd: true
  },}