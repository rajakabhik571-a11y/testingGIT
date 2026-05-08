const display = document.getElementById('display');
const buttons = document.querySelectorAll('.btn');
let currentExpression = '';

const updateDisplay = () => {
  display.textContent = currentExpression || '0';
};

const calculate = () => {
  try {
    const sanitized = currentExpression
      .replace(/÷/g, '/')
      .replace(/×/g, '*')
      .replace(/−/g, '-')
      .replace(/%/g, '/100');

    const result = Function(`"use strict"; return (${sanitized})`)();
    currentExpression = String(result);
  } catch (error) {
    currentExpression = 'Error';
  }
};

buttons.forEach(button => {
  const action = button.dataset.action;

  button.addEventListener('click', () => {
    if (action === 'clear') {
      currentExpression = '';
    } else if (action === 'delete') {
      currentExpression = currentExpression.slice(0, -1);
    } else if (action === '=') {
      calculate();
    } else if (action === 'percent') {
      currentExpression += '%';
    } else {
      if (currentExpression === 'Error') currentExpression = '';
      const lastChar = currentExpression.slice(-1);
      const operators = ['+', '-', '*', '/', '.'];

      if (operators.includes(action) && operators.includes(lastChar)) {
        currentExpression = currentExpression.slice(0, -1) + action;
      } else {
        currentExpression += action;
      }
    }
    updateDisplay();
  });
});

updateDisplay();
