let username = "Alex";
let age = 25;
function greet(name, age) {
    return `Hello, my name is ${name} and I am ${age} years old.`;
}
console.log(greet(username, age));
const sum = (a, b) => {
    return a + b;
};
console.log(sum(5, 10));
//  boolean
let isCool = true;
// number
let ages = 58;
//  string
let eye_color = "brow";
let favourite_quote = `I'm not old i'm only ${ages}`;
//  array
let pet = ["dog", "cat", "parrot"];
let pet2 = ["dog", "cat", "parrot"];
// object
let wizard = {
    a: "Jhon",
};
//  null and undefined
let meh = undefined;
let noo = null;
//  Tuple
let basket;
basket = ["apple", 5];
//  Enum means enumerable
var size;
(function (size) {
    size[size["small"] = 1] = "small";
    size[size["medium"] = 2] = "medium";
    size[size["large"] = 3] = "large";
})(size || (size = {}));
let sizeName = size[2];
console.log(sizeName);
export {};
