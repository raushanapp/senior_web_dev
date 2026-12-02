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
