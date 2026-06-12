let myArray = [];

// push and pop

myArray.push(1);
myArray.push(2);
myArray.push(3);

console.log(myArray); // [1, 2, 3]

myArray.pop();

console.log(myArray);

// shift and unshift

myArray.unshift(0);
console.log(myArray); // [0, 1, 2]

myArray.shift();
console.log(myArray); // [1, 2]

// length

console.log(myArray.length); // 2

// clear

myArray.length = 0; // alternative: myArray = [];
console.log(myArray); // []

// slice and splice

myArray.push(1, 2, 3, 4, 5);
console.log(myArray); // [1, 2, 3, 4, 5]

let slicedArray = myArray.slice(1, 4);
console.log(slicedArray);

myArray.splice(2, 1); // remove 1 element at index 2
console.log(myArray); // [1, 2, 4, 5]