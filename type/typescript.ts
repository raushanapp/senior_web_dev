let username: string = "Alex";
let age: number = 25;

function greet(name: string, age: number): string {
  return `Hello, my name is ${name} and I am ${age} years old.`;
}

console.log(greet(username, age));

const sum = (a: number, b: number): number => {
  return a + b;
};

console.log(sum(5, 10));

//  boolean

let isCool: boolean = true;

// number
let ages: number = 58;

//  string

let eye_color: string = "brow";
let favourite_quote: string = `I'm not old i'm only ${ages}`;

//  array
let pet: string[] = ["dog", "cat", "parrot"];
let pet2: Array<string> = ["dog", "cat", "parrot"];

// object
let wizard: object = {
  a: "Jhon",
};

//  null and undefined
let meh: undefined = undefined;
let noo: null = null;

//  Tuple
let basket: [string, number];
basket = ["apple", 5];

//  Enum means enumerable

enum size {
  small = 1,
  medium = 2,
  large = 3,
}

let sizeName: string | undefined = size[2];
console.log(sizeName);
