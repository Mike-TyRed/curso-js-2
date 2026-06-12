// 1
let myArray = ['cat', 'dog', 'rabbit', 'hamster', 'horse'];
console.log(myArray);

// 2
myArray.unshift('mouse');
myArray.push('cow');
console.log(myArray);

// 3
myArray.splice(3, 1);
console.log(myArray);

// 4
let mySet = new Set(['book 1', 'book 2', 'book 3', 'book 4', 'book 5']);
console.log(mySet);

// 5
mySet.add('book 6', 'book 6');
console.log(mySet);

// 6
mySet.delete('book 3');
console.log(mySet);

// 7
let myMap = new Map([
    [1, 'january'], [2, 'february'], [3, 'march'], [4, 'april'], [5, 'may'], [6, 'june'], [7, 'july'], [8, 'august'], [9, 'september'], [10, 'october'], [11, 'november'], [12, 'december']
]);
console.log(myMap);

// 8
console.log(myMap.has(5));

onc