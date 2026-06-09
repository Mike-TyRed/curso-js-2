let message = "Hello, World!";

// String properties and methods
console.log(message);
console.log(message.length);
console.log(message[7]);
console.log(message.toUpperCase());
console.log(message.toLowerCase());
console.log(message.indexOf("World"));
console.log(message.includes("World"));
console.log(message.includes("Word"));
console.log(message.slice(0, 8));
console.log(message.replace('Hello', 'Hi'));

// Template literals
let message2 = `The message is: ${message}`;
console.log(message2);