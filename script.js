// Змінна для збору виводу в HTML
let outputText = "--- Початок виконання скриптів (див. також консоль) ---\n\n";

// Функція для додавання тексту до виводу
function appendOutput(text) {
    console.log(text);
    outputText += text + "\n";
}

// 1. Варіанти створення функцій

appendOutput("--- 1. Варіанти створення функцій ---");

// A. Function Declaration (Оголошення функції)
function exampleDeclaration(name) {
    return `A. Declaration: Привіт, ${name}!`;
}
appendOutput(exampleDeclaration("Анна"));

// B. Function Expression (Функціональний вираз)
const exampleExpression = function(name) {
    return `B. Expression: Привіт, ${name}!`;
};
appendOutput(exampleExpression("Богдан"));

// C. Arrow Function (Стрілкова функція)
const exampleArrow = (name) => {
    return `C. Arrow Function: Привіт, ${name}!`;
};
appendOutput(exampleArrow("Віктор"));

// D. Short Arrow Function (Коротка стрілкова функція) - для функцій з одним виразом
const exampleShortArrow = name => `D. Short Arrow: Привіт, ${name}!`;
appendOutput(exampleShortArrow("Галина"));


// 2. Функція, що виводить кількість аргументів

appendOutput("\n--- 2. Кількість аргументів ---");

function countArguments(...args) {
    // Оператор rest (...) збирає всі передані аргументи в масив 'args'
    return args.length;
}

const argsCount = countArguments(1, 'apple', true, {key: 42});
appendOutput(`Кількість переданих аргументів: ${argsCount}`); 

// 3. Функція порівняння двох чисел (-1, 1, 0)

appendOutput("\n--- 3. Функція порівняння ---");

function compareNumbers(a, b) {
    if (a < b) {
        return -1;
    } else if (a > b) {
        return 1;
    } else {
        return 0;
    }
}

appendOutput(`Порівняння (15, 20): ${compareNumbers(15, 20)}`);  // -1
appendOutput(`Порівняння (50, 40): ${compareNumbers(50, 40)}`);  // 1
appendOutput(`Порівняння (100, 100): ${compareNumbers(100, 100)}`); // 0

// 4. Функція обчислення факторіалу

appendOutput("\n--- 4. Обчислення факторіалу ---");

function calculateFactorial(n) {
    // Перевірка на некоректні дані
    if (n < 0 || !Number.isInteger(n)) {
        return "Некоректне введення (потрібне ціле невід'ємне число)";
    }
    // Базовий випадок для 0! та 1!
    if (n === 0 || n === 1) {
        return 1;
    }

    let result = 1;
    for (let i = 2; i <= n; i++) {
        result *= i;
    }
    return result;
}

appendOutput(`Факторіал 5 (5!): ${calculateFactorial(5)}`); // 120
appendOutput(`Факторіал 0 (0!): ${calculateFactorial(0)}`); // 1

// 5. Функція перетворення трьох цифр в одне число

appendOutput("\n--- 5. Об'єднання трьох цифр ---");

function combineDigits(d1, d2, d3) {
    // Найпростіший і найнадійніший спосіб - використовувати рядок:
    const combinedString = `${d1}${d2}${d3}`; 
    return Number(combinedString);
    
    // Альтернативний математичний спосіб:
    // return d1 * 100 + d2 * 10 + d3;
}

appendOutput(`Об'єднання цифр (1, 4, 9): ${combineDigits(1, 4, 9)}`); // 149
appendOutput(`Об'єднання цифр (7, 0, 5): ${combineDigits(7, 0, 5)}`); // 705

// 6. Функція обчислення площі (прямокутник/квадрат)

appendOutput("\n--- 6. Обчислення площі ---");

function calculateArea(length, width) {
    // Перевіряємо, чи був переданий другий аргумент
    if (width === undefined) {
        // Якщо width не передано, це квадрат
        return length * length;
    } else {
        // Якщо обидва параметри є, це прямокутник
        return length * width;
    }
}

appendOutput(`Площа прямокутника (5x10): ${calculateArea(5, 10)}`); // 50
appendOutput(`Площа квадрата (зі стороною 7): ${calculateArea(7)}`);  // 49


// Вивід результату в HTML
document.getElementById('output').innerText = outputText;