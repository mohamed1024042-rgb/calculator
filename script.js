const display = document.getElementById('screen');
const historyDisplay = document.getElementById('history');

function pressNum(num) {
    if (display.value === '0') {
        display.value = num;
    } else {
        display.value += num;
    }
}

function pressOp(op) {
    const end = display.value.slice(-1);
    
    if (['+', '-', '*', '/'].includes(end)) {
        display.value = display.value.slice(0, -1) + op;
    } else if (display.value !== '') {
        display.value += op;
    }
}

function pressDot(dot) {
    if (display.value.slice(-1) === '.') return;
    display.value += dot;
}

function clearScreen() {
    display.value = '';
    historyDisplay.innerText = '';
}

function calculate() {
    try {
        if (display.value) {
            const rawExpression = display.value;
            const result = eval(rawExpression);
            
            historyDisplay.innerText = rawExpression + ' =';
            display.value = result;
        }
    } catch {
        display.value = 'Error';
    }
}

function setTheme(themeName) {
    document.documentElement.setAttribute('data-theme', themeName);
}