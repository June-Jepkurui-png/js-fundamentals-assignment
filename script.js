//Variables and Conditionals
let userName = "June";
let age = 21;

if (age >= 18) {
  console.log(`${userName} is an adult.`);
} else {
  console.log(`${userName} is a minor.`);
}

//Functions

// Calculates total price after adding tax
function calculateTotal(price, taxRate) {
  return price + price * taxRate;
}
console.log("Total with tax:", calculateTotal(100, 0.15));

// Formats a name: trims spaces and converts to uppercase
function formatName(name) {
  return name.trim().toUpperCase();
}
console.log("Formatted name:", formatName("  JavaScript  "));

//Loops

// Countdown from 5 to 1 using a for loop
for (let i = 5; i >= 1; i--) {
  console.log("Countdown:", i);
}

// Print each fruit in an array using forEach
const fruits = ["Apple", "Banana", "Cherry"];
fruits.forEach(fruit => {
  console.log("Fruit:", fruit);
});

//DOM Manipulation

// Change text content when button is clicked
const greetBtn = document.getElementById("greetBtn");
greetBtn.addEventListener("click", function () {
  document.getElementById("greeting").textContent = `Hello, ${userName}!`;
});

// Display countdown on the web page
const countdownEl = document.getElementById("countdown");
for (let i = 3; i >= 1; i--) {
  countdownEl.innerHTML += `<p>Countdown: ${i}</p>`;
}

// Dynamically add list items to the page
const itemList = document.getElementById("itemList");
const items = ["Learn Variables", "Write Functions", "Understand DOM"];
items.forEach(item => {
  const li = document.createElement("li");
  li.textContent = item;
  itemList.appendChild(li);
});