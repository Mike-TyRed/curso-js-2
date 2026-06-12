//* funciones avanzadas

//* ciudadanos de primera clase
const greet = function (name) {
    // console.log(`Hi, ${name}`);
}

greet('mike');

function processGreeting(greetFunction, name) {
    greetFunction(name);
}

function returnGreeting() {
    return greet;
}

processGreeting(greet, 'miketyred');

const greet2 = returnGreeting();
greet2('mike tyred');

//* arrow function avanzados

const multiply = (x, y) => x * y;
// console.log(multiply(2, 5));

const handler = {
    name: 'mike',
    greeting: function () {
        console.log(`hi, ${this.name}`);
    },
    arrowGreeting: () => {
        console.log(`hi, ${this.name}`);
    },
};

// handler.greeting();
// handler.arrowGreeting();

//* IFFE

(function () {
    // console.log('IIFE clasic');
}) ();

(() => {
    // console.log('IIFE arrow clasic');
}) ();

//* parametros rest

function sum(...numbers) {
    console.log(numbers);
}

// sum(1, 2, 3, 4, 5);

//* operador spread (...)

const numbers = [1, 2, 3];
function sumWithSpread(x, y, z) {
    return x + y + z;
}

// console.log(sumWithSpread(1, 2, 3));
// console.log(sumWithSpread(...numbers));

//* closures

function createCounter() {
    let counter = 0;
    return function () {
        counter++;
        console.log(`counter: ${counter}`);
    }
}

const counter = createCounter();

// counter();

//* recursividad
function factorial(number) {
    if(number == 1) {
        return number;
    }
    return number * factorial(number - 1);
}

// console.log(factorial(5));

//* funciones parciales

function partialSum(x) {
    return function (y, z) {
        return sum(x, y, z);
    }
}

const sumWith = partialSum(4);
// console.log(sumWith(2, 4));

// * currying

function currySum(x) {
    return function (y) {
        return function (z) {
            return sum(x, y, z);
        }
    }
};

const sumXY = currySum(1)(2);
// sumXY(4);

// * callbacks

