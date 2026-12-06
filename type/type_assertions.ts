// Assertions
//  simple terms of english to typescript override the data
//  mean we are telling TypeScript to treat a value as a specific type
interface CatArmy {
  count: number;
  type: string;
  magic: string;
}

let dog = {} as CatArmy;
dog.count = 5;

//  function

class Animal {
  public sing: string = "lalal";
  constructor(sound: string) {
    this.sing = sound;
  }
  greet(): string {
    return `Hello ${this.sing}`;
  }
}

let lion = new Animal("Roar");
console.log(lion.greet());

//  Union Type
let confused: string | number = 100;
confused = "Hello";
confused = 42;

let x: number = 10;
x = 2;
