// See 'N' Say Storymaker - JavaScript (Full Version)
// --------------------------------------------------
// Features:
// - 5 word buttons that cycle through options
// - Show Story button builds a sentence from chosen parts
// - Random Story button picks random words for all parts
// - Reset button clears everything
// - Optional audio: story is spoken using Web Speech API

// Word/phrase options for each part of the story
const wordOptions = [
  // Part 1: subject
  ["The cat", "A dog", "The dragon", "My grandma", "An alien"],

  // Part 2: verb
  ["jumps", "runs", "flies", "dances", "teleports"],

  // Part 3: adverb / how
  ["happily", "slowly", "awkwardly", "like a ninja", "without stopping"],

  // Part 4: preposition / extra
  ["over", "through", "around", "towards", "away from"],

  // Part 5: object / ending
  ["a giant sandwich", "the spooky castle", "a puddle of slime", "the moon", "a pile of homework"]
];

// Store the currently selected index for each part (null = not chosen yet)
let currentIndices = [null, null, null, null, null];

// Arrays to hold references to the 5 word buttons and choice spans
const wordButtons = [];
const choiceSpans = [];

// Other important elements
let storyOutput;
let showStoryBtn;
let randomStoryBtn;
let resetStoryBtn;

// Run this after the HTML document has loaded
document.addEventListener("DOMContentLoaded", function () {
  // Get references to the five word buttons and their labels
  for (let i = 1; i <= 5; i++) {
    const btn = document.getElementById("word" + i);
    const choice = document.getElementById("choice" + i);

    wordButtons.push(btn);
    choiceSpans.push(choice);

    // Attach click handler to cycle through options for this position
    btn.addEventListener("click", function () {
      handleWordClick(i - 1); // convert 1–5 to 0–4 index
    });
  }

  // Get the story output and control buttons
  storyOutput = document.getElementById("storyOutput");
  showStoryBtn = document.getElementById("showStory");
  randomStoryBtn = document.getElementById("randomStory");
  resetStoryBtn = document.getElementById("resetStory");

  // Attach control button handlers
  showStoryBtn.addEventListener("click", showStory);
  randomStoryBtn.addEventListener("click", generateRandomStory);
  resetStoryBtn.addEventListener("click", resetStory);

  console.log("Storymaker JS fully loaded.");
});

/**
 * Handle a click on one of the word buttons.
 * Cycles through that part's wordOptions array.
 * @param {number} position - index 0–4 for which word slot is clicked
 */
function handleWordClick(position) {
  const options = wordOptions[position];

  // If null, start at 0. Otherwise move to next index (wrap around).
  if (currentIndices[position] === null) {
    currentIndices[position] = 0;
  } else {
    currentIndices[position] = (currentIndices[position] + 1) % options.length;
  }

  const chosenText = options[currentIndices[position]];

  // Update the button text and the "Choice:" label
  wordButtons[position].textContent = chosenText;
  choiceSpans[position].textContent = chosenText;
}

/**
 * Build a story from the currently selected words.
 * If some words are missing, ask the user to pick all parts.
 */
function showStory() {
  // Check if all five parts have been chosen
  const missing = currentIndices.some(function (index) {
    return index === null;
  });

  if (missing) {
    storyOutput.textContent =
      "Please choose a word for all 5 parts before showing the story.";
    return;
  }

  const parts = currentIndices.map(function (index, position) {
    return wordOptions[position][index];
  });

  const story = parts.join(" ") + ".";
  storyOutput.textContent = story;

  // Optional "take it further": speak the story out loud if supported
  speakStory(story);
}

/**
 * Generate a completely random story (randomly pick a word
 * for each part). Also fills in the choices visually.
 */
function generateRandomStory() {
  for (let position = 0; position < wordOptions.length; position++) {
    const options = wordOptions[position];
    const randomIndex = Math.floor(Math.random() * options.length);

    currentIndices[position] = randomIndex;

    const chosenText = options[randomIndex];
    wordButtons[position].textContent = chosenText;
    choiceSpans[position].textContent = chosenText;
  }

  // Build and display the final random story
  const parts = currentIndices.map(function (index, position) {
    return wordOptions[position][index];
  });

  const story = parts.join(" ") + ".";
  storyOutput.textContent = story;

  // Also speak the random story
  speakStory(story);
}

/**
 * Reset everything so a new story can be created.
 */
function resetStory() {
  currentIndices = [null, null, null, null, null];

  // Reset button text and choice labels
  for (let i = 0; i < wordButtons.length; i++) {
    wordButtons[i].textContent = "Part " + (i + 1);
    choiceSpans[i].textContent = "–";
  }

  storyOutput.textContent =
    "Choose your words, then click “Show Story” to see your silly sentence!";
}

/**
 * Use the Web Speech API to read the story out loud (if available).
 * This covers the "Take it further: Output the random story as audio".
 */
function speakStory(text) {
  if (!("speechSynthesis" in window)) {
    // Browser doesn't support speech synthesis, just skip
    return;
  }

  // Cancel anything currently speaking
  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = 1;  // normal speed
  utterance.pitch = 1; // normal pitch

  window.speechSynthesis.speak(utterance);
}
