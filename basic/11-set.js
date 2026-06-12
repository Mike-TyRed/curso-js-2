let mySet = new Set();

mySet.add(1);
mySet.add(5);
mySet.add(5);

console.log(mySet); // Set(2) { 1, 5 }

// add and delete

mySet.add('some text');
console.log(mySet); // Set(3) { 1, 5, 'some text' }

mySet.delete(5);
console.log(mySet); // Set(2) { 1, 'some text' }

// has

console.log(mySet.has(1));
console.log(mySet.has(5));

// size

console.log(mySet.size);