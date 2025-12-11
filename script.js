
// Arrays of words/phrases for each part of the story
const wordOptions = [
    ["The cat", "A dog", "The dragon", "My grandma", "An alien"],
    ["jumps", "runs", "flies", "sings", "dances"],
    ["over the hill", "through the forest", "into space", "across the river", "under the bed"],
    ["quickly", "silently", "happily", "angrily", "carefully"],
    ["to find a treasure.", "to meet a friend.", "to save the day.", "to eat cookies.", "to explore a cave."]
];

// Store the selected index for each word
let selectedIndices = [0, 0, 0, 0, 0];

// Function to update button text when clicked
function cycleWord(buttonId, wordArrayIndex) {
    const button = document.getElementById(buttonId);
    selectedIndices[wordArrayIndex] = (selectedIndices[wordArrayIndex] + 1) % wordOptions[wordArrayIndex].length;
    button.textContent = wordOptions[wordArrayIndex][selectedIndices[wordArrayIndex]];
}

// Assign event listeners to word buttons
document.getElementById("word1").addEventListener("click", () => cycleWord("word1", 0));
document.getElementById("word2").addEventListener("click", () => cycleWord("word2", 1));
document.getElementById("word3").addEventListener("click", () => cycleWord("word3", 2));
document.getElementById("word4").addEventListener("click", () => cycleWord("word4", 3));
document.getElementById("word5").addEventListener("click", () => cycleWord("word5", 4));

// Function to display the story
function showStory() {
    const story = selectedIndices.map((index, i) => wordOptions[i][index]).join(" ");
    document.getElementById("storyOutput").textContent = story;
}

// Function to generate a random story
function randomStory() {
    selectedIndices = selectedIndices.map((_, i) => Math.floor(Math.random() * wordOptions[i].length));
    selectedIndices.forEach((index, i) => {
        document.getElementById(`word${i+1}`).textContent = wordOptions[i][index];
    });
    showStory();
}

// Function to reset selections
function resetStory() {
    selectedIndices = [0, 0, 0, 0, 0];
    selectedIndices.forEach((index, i) => {
        document.getElementById(`word${i+1}`).textContent = `Word ${i+1}`;
    });
    document.getElementById("storyOutput").textContent = "";
}

// Event listeners for control buttons
document.getElementById("showStory").addEventListener("click", showStory);
document.getElementById("randomStory").addEventListener("click", randomStory);
document.getElementById("resetStory").addEventListener("click", resetStory);
