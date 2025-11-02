const quotes = [
  "Believe in yourself and all that you are 🌟",
  "The best way to predict your future is to create it ✨",
  "Don’t watch the clock; do what it does. Keep going ⏰",
  "Dream big. Work hard. Stay humble 💪",
  "Every moment is a fresh beginning 🌸",
  "Be stronger than your excuses 🚀",
  "Success is the sum of small efforts repeated daily 🌞",
];

const button = document.getElementById("generate");
const quoteBox = document.getElementById("quote");

button.addEventListener("click", function () {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  quoteBox.textContent = quotes[randomIndex];
});
