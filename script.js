// Part 1: Variables & Conditionals
document.getElementById('checkAgeBtn').addEventListener('click', () => {
  const age = parseInt(document.getElementById('ageInput').value);
  let message = '';

  if (isNaN(age)) {
    message = 'Please enter a valid number.';
  } else if (age >= 18) {
    message = 'You are an adult!';
  } else {
    message = 'You are a minor.';
  }

  document.getElementById('ageResult').textContent = message;
});

// Part 2: Functions
// Function 1: Calculate Total
function calculateTotal(a, b) {
  return a + b;
}

document.getElementById('calculateTotalBtn').addEventListener('click', () => {
  const total = calculateTotal(5, 7);
  document.getElementById('totalResult').textContent = `Total: ${total}`;
});

// Function 2: Format String
function formatString(str) {
  return str.toUpperCase().split('').reverse().join('');
}

document.getElementById('formatStringBtn').addEventListener('click', () => {
  const formatted = formatString('hello world');
  document.getElementById('stringResult').textContent = `Formatted: ${formatted}`;
});

// Part 3: Loops
// Loop 1: Generate Numbers (1 to 10)
document.getElementById('generateNumbersBtn').addEventListener('click', () => {
  const numberList = document.getElementById('numberList');
  numberList.innerHTML = ''; // Clear previous list

  for (let i = 1; i <= 10; i++) {
    const li = document.createElement('li');
    li.textContent = i;
    numberList.appendChild(li);
  }
});

// Loop 2: Countdown
document.getElementById('countdownBtn').addEventListener('click', () => {
  let count = 10;
  const countdownResult = document.getElementById('countdownResult');
  countdownResult.textContent = `Countdown: ${count}`;

  const interval = setInterval(() => {
    count--;
    countdownResult.textContent = `Countdown: ${count}`;

    if (count === 0) {
      clearInterval(interval);
      countdownResult.textContent = 'Blast off!';
    }
  }, 1000);
});

// Part 4: DOM Interactions
// Interaction 1: Change Text
document.getElementById('changeTextBtn').addEventListener('click', () => {
  document.getElementById('dynamicText').textContent = 'Updated Text!';
});

// Interaction 2: Toggle Class
document.getElementById('toggleClassBtn').addEventListener('click', () => {
  const box = document.getElementById('box');
  box.classList.toggle('active');
});

// Interaction 3: Add List Item
document.getElementById('addListItemBtn').addEventListener('click', () => {
  const ul = document.getElementById('dynamicList');
  const newItem = document.createElement('li');
  newItem.textContent = `Item ${ul.children.length + 1}`;
  ul.appendChild(newItem);
});