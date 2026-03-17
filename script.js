
const screen = document.getElementById('screen');


let currentInput = '0';


function updateScreen() {
    screen.textContent = currentInput;
}


function addToScreen(value) {
   
    if (currentInput === '0' || currentInput === 'Error') {
        currentInput = value;
    } 
   
    else {
      
        if (value === '.') {
         
            const lastNumber = currentInput.split(/[\+\-\*\/%]/).pop();
            if (lastNumber.includes('.')) {
                return; 
            }
        }
        currentInput += value;
    }
    updateScreen();
}


function clearScreen() {
    currentInput = '0';
    updateScreen();
}


function deleteLast() {
    if (currentInput.length > 1) {
        currentInput = currentInput.slice(0, -1);
    } else {
        currentInput = '0';
    }
    updateScreen();
}


function calculate() {
    try {
        
        let calculation = currentInput
            .replace(/÷/g, '/')
            .replace(/×/g, 'x')
            .replace(/−/g, '-');
        
       
        let result = eval(calculation);
        
       
        if (!isFinite(result) || isNaN(result)) {
            currentInput = 'Error';
        } else {
            
            result = Math.round(result * 10000000000) / 10000000000;
            currentInput = result.toString();
        }
    } catch (error) {
        currentInput = 'Error';
    }
    updateScreen();
}


document.addEventListener('keydown', (event) => {
    const key = event.key;
    
  
    if (key >= '0' && key <= '9') {
        addToScreen(key);
    }
    
    else if (key === '+' || key === '-' || key === '*' || key === '/') {
        addToScreen(key);
    }
    
    else if (key === '%') {
        addToScreen('%');
    }
    
    else if (key === '.') {
        addToScreen('.');
    }
    
    else if (key === 'Enter' || key === '=') {
        event.preventDefault();
        calculate();
    }
    
    else if (key === 'Backspace') {
        deleteLast();
    }
    
    else if (key === 'Escape' || key === 'c' || key === 'C') {
        clearScreen();
    }
});


updateScreen();