// map

let myMap = new Map();

myMap.set('name', 'John');
myMap.set('age', 30);
myMap.set('city', 'New York');

console.log(myMap);

myMap = new Map([
  ['name', 'John'],
  ['age', 30],
  ['city', 'New York']
]);

console.log(myMap);

myMap = new Map();

// metodos y propiedades

// set

myMap.set('name', 'John');
myMap.set('age', 30);
myMap.set('city', 'New York');

console.log(myMap);

// get

console.log(myMap.get('name'));
console.log(myMap.get('age'));
console.log(myMap.get('city'));

// has

console.log(myMap.has('name'));
console.log(myMap.has('age'));
console.log(myMap.has('city'));
console.log(myMap.has('country'));

// delete

myMap.delete('age');
console.log(myMap);

// clear

// myMap.clear();
console.log(myMap);

// size

console.log(myMap.size);