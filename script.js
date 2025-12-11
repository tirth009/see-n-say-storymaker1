// See 'N' Say Storymaker - JavaScript (Part 1)
// -------------------------------------------
// In this step we:
// - Define the word options for each part of the sentence
// - Track current choices
// - Grab basic DOM elements when the page loads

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
  }

  // Get the story output and control buttons
  storyOutput = document.getElementById("storyOutput");
  showStoryBtn = document.getElementById("showStory");
  randomStoryBtn = document.getElementById("randomStory");
  resetStoryBtn = document.getElementById("resetStory");

  // For now, just confirm setup in the console
  console.log("Storymaker JS Part 1 loaded. Elements are wired up.");
});
