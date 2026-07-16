const display = document.getElementById('display');
const keys = document.querySelector('.keys');

let current = '0';

function updateDisplay() {
  display.value = current;
}

function clearAll() {
  current = '0';
  updateDisplay();
}

function backspace() {
  if (current.length === 1) {
    current = '0';
  } else {
    current = current.slice(0, -1);
  }
  updateDisplay();
}

function append(value) {
  if (current === '0' && value !== '.') {
    current = value;
  } else {
    current += value;
  }
  updateDisplay();
}

function evaluateExpression() {
  // Replace visual symbols and trim
  const expr = current.replace(/×/g, '*').replace(/÷/g, '/').trim();

  // Allow only numbers, operators, parentheses, decimal and whitespace
  if (!/^[0-9+\-*/().\s]+$/.test(expr)) {
    current = 'Error';
    updateDisplay();
    return;
  }

  try {
    // Use Function to evaluate instead of eval; still limited by the regex above
    const result = Function('"use strict"; return (' + expr + ')')();
    current = String(result);
  } catch (e) {
    current = 'Error';
  }
  updateDisplay();
}

keys.addEventListener('click', (e) => {
  const btn = e.target.closest('button');
  if (!btn) return;

  const val = btn.dataset.value;
  const action = btn.dataset.action;

  if (action === 'clear') clearAll();
  else if (action === 'back') backspace();
  else if (action === 'equals') evaluateExpression();
  else if (val) append(val);
});

// Keyboard support
window.addEventListener('keydown', (e) => {
  const allowed = '0123456789+-*/().';
  if (e.key === 'Enter') {
    e.preventDefault();
    evaluateExpression();
  } else if (e.key === 'Backspace') {
    e.preventDefault();
    backspace();
  } else if (e.key === 'Escape') {
    e.preventDefault();
    clearAll();
  } else if (allowed.includes(e.key)) {
    e.preventDefault();
    append(e.key);
  }
});

// Initialize
updateDisplay();