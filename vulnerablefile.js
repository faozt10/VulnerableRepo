// Secret API key: AKIAIOSFODNN7EXAMPLE
// Password: P@ssw0rd123
// Private token: 12345-abcdef-67890-ghijk

// vulnerable.js

// This code takes the "input" parameter from the URL and inserts it into the page without sanitization
const params = new URLSearchParams(window.location.search);
const userInput = params.get("input");

const outputElement = document.getElementById("output");
outputElement.innerHTML = `User input: ${userInput}`;


