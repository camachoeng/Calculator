let display = document.getElementById('display');
let memoryDisplay = document.getElementById('memory-display');
let buttons = document.querySelectorAll('.btn');
let current = '';
let memory = 0;
let operator = null;
let operand = null;
let resetNext = false;

function updateDisplay() {
    display.textContent = current || '0';
    memoryDisplay.textContent = memory !== 0 ? 'M: ' + memory : '';
}

buttons.forEach(btn => {
    btn.addEventListener('click', () => {
        let value = btn.getAttribute('data-value');
        let action = btn.getAttribute('data-action');
        if (value !== null) {
            if (resetNext) {
                current = '';
                resetNext = false;
            }
            current += value;
        } else if (action) {
            switch(action) {
                case 'C':
                    current = '';
                    operator = null;
                    operand = null;
                    break;
                case '+':
                case '-':
                case '*':
                case '/':
                    if (current !== '') {
                        operand = parseFloat(current);
                        operator = action;
                        resetNext = true;
                    }
                    break;
                case '=':
                    if (operator && operand !== null && current !== '') {
                        let result = 0;
                        let num = parseFloat(current);
                        switch(operator) {
                            case '+': result = operand + num; break;
                            case '-': result = operand - num; break;
                            case '*': result = operand * num; break;
                            case '/': result = operand / num; break;
                        }
                        current = result.toString();
                        operator = null;
                        operand = null;
                        resetNext = true;
                    }
                    break;
                case 'M+':
                    memory += parseFloat(current || '0');
                    break;
                case 'M-':
                    memory -= parseFloat(current || '0');
                    break;
                case 'MR':
                    current = memory.toString();
                    resetNext = true;
                    break;
                case 'MC':
                    memory = 0;
                    break;
            }
        }
        updateDisplay();
    });
});

updateDisplay();
