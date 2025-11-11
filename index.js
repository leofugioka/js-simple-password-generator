// HTML elements that displays values
const passwordPlaceholderDisplay = document.getElementById("password-placeholder");
const passwordDisplay = document.getElementById("password");
const lengthDisplay = document.getElementById("p-length");
const copiedMessage = document.getElementById("copied");

// Buttons
const copyButton = document.getElementById("copy-button");

// Input objects
const lengthRange = document.getElementById("length");
const upperCaseCheckbox = document.getElementById("upper");
const numbersCheckbox = document.getElementById("numbers");
const symbolsCheckbox = document.getElementById("symbols");

// Form object
const generatePasswordForm = document.getElementById("generate-password-form");

// Input values
let password = passwordDisplay.textContent;
let lengthValue = lengthRange.value;
let includeUpperCase = upperCaseCheckbox.checked;
let includeNumbers = numbersCheckbox.checked;
let includeSymbols = symbolsCheckbox.checked;

// Event listeners
copyButton.addEventListener("click", () => {
  const TIMEOUT = 1600;
  navigator.clipboard
    .writeText(password)
    .then(() => {
      copiedMessage.style.opacity = 1;
      copiedMessage.classList.remove("hidden");

      setTimeout(() => {
        copiedMessage.style.opacity = 0;
      }, 1000);

      setTimeout(() => {
        copiedMessage.classList.add("hidden");
      }, TIMEOUT);
    })
    .catch((err) => {
      const originalCopiedMessage = copiedMessage.textContent;
      copiedMessage.textContent = "Error while copying to clipboard! Please Try again!";
      copiedMessage.style.opacity = 1;
      copiedMessage.classList.remove("hidden");

      setTimeout(() => {
        copiedMessage.style.opacity = 0;
      }, 1000);

      setTimeout(() => {
        copiedMessage.textContent = originalCopiedMessage;
        copiedMessage.classList.add("hidden");
      }, TIMEOUT);
    });
});

lengthRange.addEventListener("input", () => {
  const min = lengthRange.min || 8;
  const max = lengthRange.max || 30;
  lengthValue = lengthRange.value;

  const percent = ((parseInt(lengthValue) - parseInt(min)) / (parseInt(max) - parseInt(min))) * 100;

  lengthRange.style.background = `linear-gradient(to right, #137fec 0%, #137fec ${percent}%, #4a5568 ${percent}%, #4a5568 100%)`;

  lengthDisplay.textContent = lengthValue;
});

upperCaseCheckbox.addEventListener("change", () => {
  includeUpperCase = upperCaseCheckbox.checked;
});

numbersCheckbox.addEventListener("change", () => {
  includeNumbers = numbersCheckbox.checked;
});

symbolsCheckbox.addEventListener("change", () => {
  includeSymbols = symbolsCheckbox.checked;
});

generatePasswordForm.addEventListener("submit", (e) => {
  e.preventDefault();
  password = generatePassword(lengthValue, includeUpperCase, includeNumbers, includeSymbols);

  if (!passwordPlaceholderDisplay.classList.contains("hidden")) {
    passwordPlaceholderDisplay.classList.add("hidden");
  }
  passwordDisplay.textContent = password;
});

const generatePassword = (length, includeUpperCase, includeNumbers, includeSymbols) => {
  const lowerCaseLetters = "abcdefghijklmnopqrstuvwxyz";
  const upperCaseLetters = lowerCaseLetters.toUpperCase();
  const numbers = "1234567890";
  const symbols = "!@#$%^&*()_+~?></-=";

  let availableCharacters = lowerCaseLetters;
  let password = [];

  if (includeUpperCase) {
    availableCharacters += upperCaseLetters;
    password.push(getRandomChar(upperCaseLetters));
  }

  if (includeNumbers) {
    availableCharacters += numbers;
    password.push(getRandomChar(numbers));
  }

  if (includeSymbols) {
    availableCharacters += symbols;
    password.push(getRandomChar(symbols));
  }

  const remainingLength = length - password.length;

  for (let i = 0; i < remainingLength; i++) {
    password.push(getRandomChar(availableCharacters));
  }

  return shuffleArray(password).join("");
};

const getRandomChar = (string) => {
  const randomIndex = Math.floor(Math.random() * string.length);
  return string.charAt(randomIndex);
};

const shuffleArray = (array) => {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * array.length);

    [array[i], array[j]] = [array[j], array[i]];
  }

  return array;
};
