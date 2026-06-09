let message1 = "Hello, World!"
let message2 = 'Hi, World!'

// 1
console.log(message1 + " " + message2);

// 2
console.log(message1.length);

// 3
console.log(message1[0], message1[12]);

// 4
console.log(message1.toUpperCase());
console.log(message1.toLowerCase());

// 5
let message3 = `Hello world, 
this is a message 
with a number: ${message1.length}`;

// 6
console.log(`the message is: ${message1}`);

// 7
console.log(message1.replace(" ", "-"));

// 8
console.log(message2.includes("Hi"));

// 9
let result = message1 == message2 ? "The messages are the same" : "The messages are different";
console.log(result);

// 10
result = message1.length == message2.length ? "The messages have the same length" : "The messages have different lengths";
console.log(result);