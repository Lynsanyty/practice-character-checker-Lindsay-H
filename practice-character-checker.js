const readline = require('readline-sync');
let userNumber = readline.question("Hello, please pick a number 0-30! ");
let userLetter = "Hello, please pick a number 0-30!: "[userNumber];
console.log("Great! That number corresponds to: " + userLetter);