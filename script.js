let display = document.getElementById('display');
let firstNumber = '';
let secondNumber = '';
let operator = '';

function appendNumber(num) {
    if (operator === '') {
        firstNumber += num;
        display.value = firstNumber;
    } else {
        secondNumber += num;
        display.value = secondNumber;
    }
}

function appendOperator(op) {
    if (firstNumber === '') return;
    operator = op;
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

    display.value = result;
    firstNumber = result;
    secondNumber = '';
    operator = '';
}

function clearDisplay() {
    firstNumber = '';
    secondNumber = '';
    operator = '';
    display.value = '0';
}

function deleteLast() {
    if (operator === '') {
        firstNumber = firstNumber.slice(0, -1);
        display.value = firstNumber || '0';
    } else {
        secondNumber = secondNumber.slice(0, -1);
        display.value = secondNumber || '0';
    }
}
