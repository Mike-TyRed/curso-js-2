// 1. Utiliza map, filter y reduce para crear un ejemplo diferente al de la lección

let numbers = [1, 3, 5, 7, 8, 9, 10];

let tripled = numbers.map(element => element * 3);
let uneven = numbers.filter(element => element % 2 != 0);
let minus = numbers.reduce((result, current) => result - current, 0);

// console.log(tripled);
// console.log(uneven);
// console.log(minus);

// 2. Dado un array de números, crea uno nuevo con dichos números elevados al cubo y filtra sólo los números pares

function potencia(number, exponent) {    

    if(exponent === 0) {
        return 1;
    }

    return number * potencia(number, exponent - 1);
}

function elevarPotencia(number) {
    return potencia(number, number);
}

let numbers2 = numbers.map(element => elevarPotencia(element));
// console.log(numbers2.filter(element => element % 2 === 0));

// 3. Utiliza flat y flatMap para crear un ejemplo diferente al de la lección

let nestedArray = [1, [2, 3, [4, 5, [6, 7], [8], 9], 10], 11];
let flatArray = nestedArray.flat(3);

let phrases = ["Hola", "mundo"]
let words = phrases.flatMap(phrase => phrase.split(""))
// console.log(words);

// 4. Ordena un array de números de mayor a menor

let arraySorted = flatArray.sort((x, b) => x - b);
// console.log(arraySorted);

// 5. Dados dos sets, encuentra la unión, intersección y diferencia de ellos

const setA = new Set([1, 2, 3, 6, 7, 8, 11]);
const setB = new Set([3, 8, 4, 9, 5, 11]);

let union = new Set([...setA, ...setB])
let intersection = new Set([...setA].filter(element => setB.has(element)));
let diference = new Set([...setA].filter(element => !setB.has(element)));
// console.log(diference);

// 6. Itera los resultados del ejercicio anterior

// union.forEach(element => console.log(element));
// intersection.forEach(element => console.log(element));
// diference.forEach(element => console.log(element));

// 7. Crea un mapa que almacene información se usuarios (nombre, edad y email) e itera los datos

const users = new Map([
    [1, {
        name: 'mike',
        age: 27,
        email: 'mike@example.com'
    }],
    [2, {
        name: 'naomi',
        age: 22,
        email: 'naomi@example.com'
    }],
    [3, {
        name: 'daniel',
        age: 15,
        email: 'daniel@example.com'
    }]
]);

// users.forEach((value, key) => {console.log(`${key}: ${value}`)});


// 8. Dado el mapa anterior, crea un array con los nombres

const names = Array.from(users.values())
    .map(user => user.name);

// console.log(names);


// 9. Dado el mapa anterior, obtén un array con los email de los usuarios mayores de edad y transfórmalo a un set

const adults = Array.from(users.values())
    .filter(user => user.age >= 18)
    .map(user => user.email);

const emails = new Set(adults);

// console.log(emails);

// 10. Transforma el mapa en un objeto, a continuación, transforma el objeto en un mapa con clave el email de cada usuario y como valor todos los datos del usuario

const usersObject = Object.fromEntries(users);

const usersByEmail = new Map(
    Object.values(usersObject)
        .map(user => [user.email, user])
);

console.log(usersByEmail);
