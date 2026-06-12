// 1

const greet = (name) => {
    return `greetings ${name}`;
}

function greetUser(name) {
    return greet(name);
}

// console.log(greetUser('mike'));

// 2

const multiply = (x, y, z) => x * y * z;

const curryMul = (x) => {
    return (y) => {
        return (z) => {
            return multiply(x, y, z);
        }
    }
};

let result = curryMul(1)(2)(3);
// console.log(result);

// 3

function potencia(number, exponent) {    

    if(exponent === 0) {
        return 1;
    }

    return number * potencia(number, exponent - 1);
}

function elevarPotencia(number) {
    return potencia(number, number);
}

// console.log(elevarPotencia(5));

// 4
function createCounter(value) {
    let v = value;

    return {
        increment() {
            v++;
            return v;
        },
        decrement() {
            return --v;
        },
        getValue() {
            return v;
        },
    }
}

// const counter = createCounter(5);
// console.log(counter.decrement());
// console.log(counter.decrement());
// console.log(counter.decrement());
// console.log(counter.decrement());

// 5
function sumManyTimes(multipler, ...numbers) {

    let sum = 0;
    for (let number of numbers) {
        sum += number
    }
    return sum * multipler;
}

// console.log(sumManyTimes(5, 1, 2, 3, 4, 5));

// 6
 function sum(...numbers) {
    let result = 0;
    for (let number of numbers) {
        result += number;
    }
    return result;
 }

 function processData(data, callback) {
    const result = sum(...data);
    callback(result);
 }

 function processResult(result) {
    console.log(`The result is: ${result}`);
 }

//  processData([1, 2, 3, 4, 5], processResult);

//  7

function partialCalculate(x) {
    return function (y, z) {
        return sum(y, z) * x ;
    }
}

result = partialCalculate(10);
// console.log(result(2, 3));

// 8
function sumManyTimes(multipler, ...numbers) {

    let sum = 0;
    for (let number of numbers) {
        sum += number
    }
    return sum * multipler;
}

// 9
// const multiply = (x, y, z) => x * y * z;

// 10
const handler = {
    name: 'mike',
    greeting: function () {
        console.log(`Hola, ${this.name}`)
    },
}

handler.greeting();