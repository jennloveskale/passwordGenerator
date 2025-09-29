// list of all available charachters
const uppercaseLetters = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z"];
const lowercaseLetters = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x",  "y", "z"];
const numbers = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];
const symbols = ["~", "`", "!", "@", "#", "$", "%", "^", "&", "*", "(", ")", "_", "-", "+", "=", "{", "[", "}", "]", ",", "|", ":", ";", "<", ">", ".", "?", "/"];
const upperLower = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z", "a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x",  "y", "z"];
const upperSymbols = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z", "~", "`", "!", "@", "#", "$", "%", "^", "&", "*", "(", ")", "_", "-", "+", "=", "{", "[", "}", "]", ",", "|", ":", ";", "<", ">", ".", "?", "/"];
const upperNumbers = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];
const lowerNumbers = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x",  "y", "z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];
const lowerSymbols = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x",  "y", "z", "~", "`", "!", "@", "#", "$", "%", "^", "&", "*", "(", ")", "_", "-", "+", "=", "{", "[", "}", "]", ",", "|", ":", ";", "<", ">", ".", "?", "/"];
const symbolsNumbers = ["~", "`", "!", "@", "#", "$", "%", "^", "&", "*", "(", ")", "_", "-", "+", "=", "{", "[", "}", "]", ",", "|", ":", ";", "<", ">", ".", "?", "/", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9"]
const upperLowerSymbols = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z", "a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x",  "y", "z", "~", "`", "!", "@", "#", "$", "%", "^", "&", "*", "(", ")", "_", "-", "+", "=", "{", "[", "}", "]", ",", "|", ":", ";", "<", ">", ".", "?", "/"]
const upperLowerNumbers = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z", "a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x",  "y", "z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9"]
const upperSymbolsNumbers = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z", "~", "`", "!", "@", "#", "$", "%", "^", "&", "*", "(", ")", "_", "-", "+", "=", "{", "[", "}", "]", ",", "|", ":", ";", "<", ">", ".", "?", "/", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9"]
const lowerSymbolsNumbers = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x",  "y", "z", "~", "`", "!", "@", "#", "$", "%", "^", "&", "*", "(", ")", "_", "-", "+", "=", "{", "[", "}", "]", ",", "|", ":", ";", "<", ">", ".", "?", "/", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9"]
const upperLowerSymbolsNumbers = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z", "a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x",  "y", "z", "~", "`", "!", "@", "#", "$", "%", "^", "&", "*", "(", ")", "_", "-", "+", "=", "{", "[", "}", "]", ",", "|", ":", ";", "<", ">", ".", "?", "/", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9"]

// output for password one
let password1 = document.getElementById("password1-el");
// output for password two
let password2 = document.getElementById("password2-el");

// function to generate passwords
function generatePassword() {
  let pwd1 = "";
  let pwd2 = "";
  let passwordLength = document.getElementById("length").value;
  let symbolsChecked = document.getElementById("symbols").checked;
  let numbersChecked = document.getElementById("numbers").checked;
  let lowercaseChecked = document.getElementById("lowercase").checked;
  let uppercaseChecked = document.getElementById("uppercase").checked;
    
  if (uppercaseChecked === true && lowercaseChecked === true && symbolsChecked === true && numbersChecked === true) {
    for (let i = 0; i < passwordLength; i++) {
      pwd1 += upperLowerSymbolsNumbers[Math.floor(Math.random() * upperLowerSymbolsNumbers.length)];
      pwd2 += upperLowerSymbolsNumbers[Math.floor(Math.random() * upperLowerSymbolsNumbers.length)];
    }
    password1.textContent = pwd1;
    password2.textContent = pwd2;
    } else if (uppercaseChecked === true && lowercaseChecked === true && symbolsChecked === true) {
    for (let i = 0; i < passwordLength; i++) {
      pwd1 += upperLowerSymbols[Math.floor(Math.random() * upperLowerSymbols.length)];
      pwd2 += upperLowerSymbols[Math.floor(Math.random() * upperLowerSymbols.length)];
    }
    password1.textContent = pwd1;
    password2.textContent = pwd2;
    } else if (uppercaseChecked === true && lowercaseChecked === true && numbersChecked === true) {
    for (let i = 0; i < passwordLength; i++) {
      pwd1 += upperLowerNumbers[Math.floor(Math.random() * upperLowerNumbers.length)];
      pwd2 += upperLowerNumbers[Math.floor(Math.random() * upperLowerNumbers.length)];
    }
    password1.textContent = pwd1;
    password2.textContent = pwd2;
    } else if (uppercaseChecked === true && symbolsChecked === true && numbersChecked) {
    for (let i = 0; i < passwordLength; i++) {
      pwd1 += upperSymbolsNumbers[Math.floor(Math.random() * upperSymbolsNumbers.length)];
      pwd2 += upperSymbolsNumbers[Math.floor(Math.random() * upperLower.length)];
    }
    password1.textContent = pwd1;
    password2.textContent = pwd2;
    } else if (lowercaseChecked === true && symbolsChecked === true && numbersChecked === true) {
    for (let i = 0; i < passwordLength; i++) {
      pwd1 += lowerSymbolsNumbers[Math.floor(Math.random() * lowerSymbolsNumbers.length)];
      pwd2 += lowerSymbolsNumbers[Math.floor(Math.random() * lowerSymbolsNumbers.length)];
    }
    password1.textContent = pwd1;
    password2.textContent = pwd2;
    } else if (lowercaseChecked === true && numbersChecked === true) {
    for (let i = 0; i < passwordLength; i++) {
      pwd1 += lowerNumbers[Math.floor(Math.random() * lowerNumbers.length)];
      pwd2 += lowerNumbers[Math.floor(Math.random() * lowerNumbers.length)];
    }
    password1.textContent = pwd1;
    password2.textContent = pwd2;
    } else if (symbolsChecked === true && numbersChecked === true) {
    for (let i = 0; i < passwordLength; i++) {
      pwd1 += symbolsNumbers[Math.floor(Math.random() * symbolsNumbers.length)];
      pwd2 += symbolsNumbers[Math.floor(Math.random() * symbolsNumbers.length)];
    }
    password1.textContent = pwd1;
    password2.textContent = pwd2;
    } else if (lowercaseChecked === true && symbolsChecked === true) {
    for (let i = 0; i < passwordLength; i++) {
      pwd1 += lowerSymbols[Math.floor(Math.random() * lowerSymbols.length)];
      pwd2 += lowerSymbols[Math.floor(Math.random() * lowerSymbols.length)];
    }
    password1.textContent = pwd1;
    password2.textContent = pwd2;
    } else if (uppercaseChecked === true && numbersChecked === true) {
    for (let i = 0; i < passwordLength; i++) {
      pwd1 += upperNumbers[Math.floor(Math.random() * upperNumbers.length)];
      pwd2 += upperNumbers[Math.floor(Math.random() * upperNumbers.length)];
    }
    password1.textContent = pwd1;
    password2.textContent = pwd2;
    } else if (uppercaseChecked === true && symbolsChecked === true) {
    for (let i = 0; i < passwordLength; i++) {
      pwd1 += upperSymbols[Math.floor(Math.random() * upperSymbols.length)];
      pwd2 += upperSymbols[Math.floor(Math.random() * upperSymbols.length)];
    }
    password1.textContent = pwd1;
    password2.textContent = pwd2;
    } else if (uppercaseChecked === true && lowercaseChecked === true) {
    for (let i = 0; i < passwordLength; i++) {
      pwd1 += upperLower[Math.floor(Math.random() * upperLower.length)];
      pwd2 += upperLower[Math.floor(Math.random() * upperLower.length)];
    }
    password1.textContent = pwd1;
    password2.textContent = pwd2;
    }
    else if (uppercaseChecked === true) {
    for (let i = 0; i < passwordLength; i++) {
      pwd1 += uppercaseLetters[Math.floor(Math.random() * uppercaseLetters.length)];
      pwd2 += uppercaseLetters[Math.floor(Math.random() * uppercaseLetters.length)];
    }
    password1.textContent = pwd1;
    password2.textContent = pwd2;
    } else if (lowercaseChecked === true) {
    for (let i = 0; i < passwordLength; i++) {
      pwd1 += lowercaseLetters[Math.floor(Math.random() * lowercaseLetters.length)];
      pwd2 += lowercaseLetters[Math.floor(Math.random() * lowercaseLetters.length)];
    }
    password1.textContent = pwd1;
    password2.textContent = pwd2;
    } else if (numbersChecked === true) {
    for (let i = 0; i < passwordLength; i++) {
      pwd1 += numbers[Math.floor(Math.random() * numbers.length)];
      pwd2 += numbers[Math.floor(Math.random() * numbers.length)];
    }
    password1.textContent = pwd1;
    password2.textContent = pwd2;
    } else if (symbolsChecked === true) {
    for (let i = 0; i < passwordLength; i++) {
      pwd1 += symbols[Math.floor(Math.random() * symbols.length)];
      pwd2 += symbols[Math.floor(Math.random() * symbols.length)];
    }
    password1.textContent = pwd1;
    password2.textContent = pwd2;
    } 
  }

