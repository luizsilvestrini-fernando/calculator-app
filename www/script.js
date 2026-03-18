const displayExpression = document.getElementById('expression');
const displayResult = document.getElementById('result');
const buttonsGrid = document.getElementById('buttons-grid');

let currentInput = '';
let isError = false;

// Configuração do layout de botões
const buttons = [
    { label: 'sin', value: 'sin(' },
    { label: 'cos', value: 'cos(' },
    { label: 'tan', value: 'tan(' },
    { label: 'log', value: 'log10(' },
    { label: 'ln', value: 'log(' },
    
    { label: '(', value: '(' },
    { label: ')', value: ')' },
    { label: '√', value: 'sqrt(' },
    { label: '^', value: '^' },
    { label: '!', value: '!' },
    
    { label: '7', value: '7', class: 'num' },
    { label: '8', value: '8', class: 'num' },
    { label: '9', value: '9', class: 'num' },
    { label: 'DEL', action: 'del', class: 'action' },
    { label: 'AC', action: 'clear', class: 'action clear' },
    
    { label: '4', value: '4', class: 'num' },
    { label: '5', value: '5', class: 'num' },
    { label: '6', value: '6', class: 'num' },
    { label: '×', value: '*', class: 'op' },
    { label: '÷', value: '/', class: 'op' },
    
    { label: '1', value: '1', class: 'num' },
    { label: '2', value: '2', class: 'num' },
    { label: '3', value: '3', class: 'num' },
    { label: '+', value: '+', class: 'op' },
    { label: '-', value: '-', class: 'op' },
    
    { label: '0', value: '0', class: 'num' },
    { label: '.', value: '.', class: 'num' },
    { label: 'π', value: 'pi' },
    { label: 'e', value: 'e' },
    { label: '=', action: 'eval', class: 'action eval' }
];

// Gerar os botões na UI
function renderButtons() {
    buttons.forEach(btn => {
        const buttonEl = document.createElement('button');
        buttonEl.textContent = btn.label;
        if (btn.class) {
            buttonEl.className = btn.class;
        }

        buttonEl.addEventListener('click', () => handleButtonClick(btn));
        buttonsGrid.appendChild(buttonEl);
    });
}

function handleButtonClick(btn) {
    if (isError) {
        clearCalculator();
    }

    if (btn.action === 'clear') {
        clearCalculator();
    } else if (btn.action === 'del') {
        deleteLastChar();
    } else if (btn.action === 'eval') {
        evaluateExpression();
    } else if (btn.value) {
        appendInput(btn.value);
    }
}

function clearCalculator() {
    currentInput = '';
    isError = false;
    updateDisplay();
    displayExpression.textContent = '';
}

function deleteLastChar() {
    currentInput = currentInput.slice(0, -1);
    updateDisplay();
}

function appendInput(value) {
    currentInput += value;
    updateDisplay();
}

function updateDisplay() {
    // Formatar a exibição para ser visualmente mais amigável
    let displayStr = currentInput
        .replace(/\*/g, '×')
        .replace(/\//g, '÷')
        .replace(/pi/g, 'π')
        .replace(/sqrt\(/g, '√(');
        
    displayResult.textContent = displayStr || '0';
}

function evaluateExpression() {
    if (!currentInput) return;
    
    try {
        // Usa a biblioteca math.js para avaliar a expressão
        let result = math.evaluate(currentInput);
        
        // Trata a precisão de ponto flutuante (ex: 0.1 + 0.2 = 0.3)
        result = math.format(result, { precision: 14 });
        
        // Atualiza a tela
        displayExpression.textContent = currentInput
            .replace(/\*/g, '×')
            .replace(/\//g, '÷')
            .replace(/pi/g, 'π') + ' =';
            
        currentInput = result.toString();
        isError = false;
        updateDisplay();
    } catch (error) {
        displayExpression.textContent = 'Erro de sintaxe';
        displayResult.textContent = 'Erro';
        isError = true;
    }
}

// Suporte para teclado físico
document.addEventListener('keydown', (e) => {
    if (isError) {
        clearCalculator();
    }
    
    const key = e.key;
    
    // Números e operadores básicos
    if (/^[0-9\+\-\*\/\.\(\)\^]$/.test(key)) {
        e.preventDefault();
        appendInput(key);
    } else if (key === 'Enter' || key === '=') {
        e.preventDefault();
        evaluateExpression();
    } else if (key === 'Backspace') {
        e.preventDefault();
        deleteLastChar();
    } else if (key === 'Escape') {
        e.preventDefault();
        clearCalculator();
    }
});

// Inicialização
renderButtons();
