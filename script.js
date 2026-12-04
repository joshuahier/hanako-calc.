// HANAKO CALCULATOR PROGRAM

function degreesToRadians(degrees) {
    return degrees * Math.PI / 180;
}

function sinDegrees(degrees) {
    return Math.sin(degreesToRadians(degrees));
}

function cosDegrees(degrees) {
    return Math.cos(degreesToRadians(degrees));
}

function tanDegrees(degrees) {
    const radians = degreesToRadians(degrees);
    const cosine = Math.cos(radians);

    if (Math.abs(cosine) < 1e-12) {
        return NaN;
    }

    return Math.sin(radians) / cosine;
}

function preprocessExpression(expression) {
    let expr = expression
        .replaceAll('x', '*')
        .replaceAll(':', '/')
        .replaceAll('÷', '/')
        .replaceAll('×', '*')
        .replaceAll('sin(', 'sinDegrees(')
        .replaceAll('cos(', 'cosDegrees(')
        .replaceAll('tan(', 'tanDegrees(')
        .replaceAll('log(', 'Math.log10(')
        .replaceAll('^', '**')
        .replaceAll('√', 'Math.sqrt(')
        .replaceAll('mod', '%')
        .replaceAll('π', 'Math.PI');

    const openBrackets = (expr.match(/\(/g) || []).length;
    const closeBrackets = (expr.match(/\)/g) || []).length;
    if (openBrackets > closeBrackets) {
        expr += ")".repeat(openBrackets - closeBrackets);
    }

    return expr;
}

function appendValue(value) {
    const display = document.getElementById("display");
    display.value += value;
}

function clearDisplay() {
    document.getElementById("display").value = "";
}

function backspace() {
    const display = document.getElementById("display");
    display.value = display.value.slice(0, -1);
}

function calculateResult() {
    const display = document.getElementById("display");
    try {
        const expr = preprocessExpression(display.value);
        const result = eval(expr);
        display.value = Number.isFinite(result) ? result : "Error";
    } catch (error) {
        display.value = "Error";
    }
}

function insertSqrt() {
    const display = document.getElementById("display");
    display.value += "√";
}

function calculateFactorial() {
    const display = document.getElementById("display");
    try {
        const expr = preprocessExpression(display.value);
        const currentValue = eval(expr);

        if (currentValue < 0 || !Number.isInteger(currentValue) || currentValue > 170) {
            display.value = "Error";
            return;
        }
        let result = 1;
        for (let i = 2; i <= currentValue; i++) {
            result *= i;
        }
        display.value = result;
    } catch (error) {
        display.value = "Error";
    }
}

function toggleAdvancedKeys() {
    const standardKeys = document.getElementById("standard-keys");
    const advancedKeys = document.getElementById("advanced-keys");

    if (standardKeys.classList.contains("hidden")) {
        standardKeys.classList.remove("hidden");
        advancedKeys.classList.add("hidden");
    } else {
        standardKeys.classList.add("hidden");
        advancedKeys.classList.remove("hidden");
    }
}