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
    // first stage of the game story.
  start: {
    text: "You wake up in the middle of nowhere, surrounded by dark "
    + "trees. You want to find your way to safety.",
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
    text: "You follow the glowing path and find a stone gate. A voice "
    + "whispers in the void, offering to help you.",
    nextState: "stoneGateChoice"
  },
  stoneGateChoice: {
    text: "Do you want to open the gate or listen to the voice? (Yes to"
    + " open the gate, No to listen to the voice)",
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
  },

  // second stage of the story array.
  riverStart: {
    text: "After opening the gate, you see a beautiful blue river, clear"
    + " yet with no life in it.",
    nextState: "riverChoice"
  },
  riverChoice: {
    text: "Do you try swimming across the river?",
    choices: [
      { text: "Yes", nextState: "riverSpirits" },
      { text: "No", nextState: "boatCrossing" }
    ]
  },
  riverSpirits: {
    text: "In mid-swim, spirits rise from the water.",
    nextState: "riverSpiritsChoice"
  },
  riverSpiritsChoice: {
    text: "Do you run away or follow the spirits?",
    choices: [
      { text: "Yes (run)", nextState: "drownEnd" },
      { text: "No (follow)", nextState: "hostEnd" }
    ]
  },
  drownEnd: {
    text: "Opps, this is a river of no going back.River pulls you under."
    + " Game Over.",
    isEnd: true
  },
  hostEnd: {
    text: "You follow the spirits. Unfortunately, they are lost souls of"
    + " past crossers needing a host. You become one. Game Over.",
    isEnd: true
  },
  boatCrossing: {
    text: "You walk along the shore and find an old boat. You cross " +
    "safely. The spirits narrates what would have happened depending on"
    +"decisions and warns you about other spirits",
    nextState: "strangerSighting"
  },
  strangerSighting: {
    text: "Ahead, you see a tent with a stranger cooking a meal.",
    nextState: "strangerChoice"
  },

    // Third and final stage of the game.
  strangerChoice: {
    text: "Do you walk up to the stranger and ask for help or " +
    "directions?",
    choices: [
      { text: "Yes", nextState: "trustStranger" },
      { text: "No", nextState: "hungerEnd" }
    ]
  },
  hungerEnd: {
    text: "You wander alone and die of hunger. Game Over.",
    isEnd: true
  },
  trustStranger: {
    text: "The stranger says: 'You must be very brave to approach me " +
    "after the river spirits warning (laughs).' Do you trust this path?",
    choices: [
      { text: "Yes", nextState: "winEnd" },
      { text: "No", nextState: "lostEnd" }
    ]
  },
  lostEnd: {
    text: "The stranger laughs, and you continue the journey yourself.",
    nextState: "lostEnd2"
},
  lostEnd2: {
    text: "Opps! you get lost again. The spirits claim you. Game Over.",
    isEnd: true
  },
  winEnd: {
    text: "The stranger leads you to the end of the forest. You won! 🎉",
    isEnd: true
  }
};

// Renders story text and choices
function renderStory() {
  const state = story[currentState];
  storyText.textContent = state.text;
  choicesDiv.innerHTML = "";
  nextBtn.style.display = "none";
  restartBtn.style.display = "none";

  if (state.isEnd) {
    // Show restart option if it's an end state
    restartBtn.style.display = "inline-block";
    console.log("Game ended. Restart available.");
  } else if (state.choices) {
    // Show choice buttons
    state.choices.forEach(choice => addChoiceButton(choice.text, choice.nextState));
    console.log("Displaying choices:", state.choices.map(c => c.text));
  } else if (state.nextState) {
    // Show next button for continuation
    nextBtn.style.display = "inline-block";
    waitingNext = true;
    console.log("Next step ready:", state.nextState);
  }
}

// Create choice buttons dynamically
function addChoiceButton(text, nextState) {
  const btn = document.createElement("button");
  btn.textContent = text;
  btn.addEventListener("click", () => {
    currentState = nextState;
    renderStory();
  });
  choicesDiv.appendChild(btn);
}

// Next button event
nextBtn.addEventListener("click", () => {
  if (!waitingNext) return;
  waitingNext = false;
  currentState = story[currentState].nextState;
  renderStory();
});

// Restart button event
restartBtn.addEventListener("click", () => {
  console.log("Restarting game...");
  currentState = "start";
  renderStory();
});

// Start the story
renderStory();
