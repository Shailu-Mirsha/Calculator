let display = document.getElementById('display');
let firstNumber = '';
let secondNumber = '';
let operator = '';

const operatorSymbols = {
    '+': '+',
    '-': '-',
    '*': '×',
    '/': '÷'
};

function updateDisplay() {
    if (operator === '') {
        display.value = firstNumber || '0';
    } else if (secondNumber === '') {
        display.value = firstNumber + ' ' + operatorSymbols[operator];
    } else {
        display.value = firstNumber + ' ' + operatorSymbols[operator] + ' ' + secondNumber;
    }
}

function appendNumber(num) {
    if (operator === '') {
        firstNumber += num;
    } else {
        secondNumber += num;
    }
    updateDisplay();
}

function appendOperator(op) {
    if (firstNumber === '') return;
    operator = op;
    updateDisplay();
}

function calculate() {
    if (firstNumber === '' || secondNumber === '' || operator === '') return;

    let result;
    let num1 = parseFloat(firstNumber);
    let num2 = parseFloat(secondNumber);

    if (operator === '+') result = num1 + num2;
    else if (operator === '-') result = num1 - num2;
    else if (operator === '*') result = num1 * num2;
    else if (operator === '/') result = num1 / num2;

    firstNumber = result;
    secondNumber = '';
    operator = '';
    updateDisplay();
}

function clearDisplay() {
    firstNumber = '';
    secondNumber = '';
    operator = '';
    updateDisplay();
}

function deleteLast() {
    if (operator === '') {
        firstNumber = firstNumber.slice(0, -1);
    } else {
        secondNumber = secondNumber.slice(0, -1);
    }
    updateDisplay();
}
