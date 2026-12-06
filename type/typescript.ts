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

//  any  - !!!!!!!!!!!!!! BE CAREFUL

let whatever: any = "aghhhh h hsfsdjkfsdk";
whatever = 42;
whatever = true;
whatever = basket;

//  Void

let sing = (): void => {
  console.log("lalalalalala");
};
sing();

// never
// 1. check two thing
//    a. function never returns
//    b. function always throws an error
// 2. example of never function

let error = (): never => {
  throw new Error("Something went wrong");
};
error();

//  Interface

interface RobotArmy {
  count: number;
  type: string;
  magic: string;
}

class Humanoid implements RobotArmy {
  count: number;
  type: string;
  magic: string;

  constructor(count: number, type: string, magic: string) {
    this.count = count;
    this.type = type;
    this.magic = magic;
  }
  fightRobotArmy(): string {
    return `Fighting robot army with ${this.count} ${this.type} units and ${this.magic} magic`;
  }

  useMagic(): string {
    return `Using ${this.magic} magic`;
  }
}

const humanoid = new Humanoid(10, "infantry", "fire");
console.log(humanoid.fightRobotArmy());
console.log(humanoid.useMagic());

interface AdvanceRobotArmy {
  advancedMagic: string;
  useAdvancedMagic(): string;
  useMagic(): string;
  fightRobotArmy(): string;
  useBasicMagic(): string;
  killCount: number;
}
class AdvancedHumanoid extends Humanoid implements AdvanceRobotArmy {
  constructor(
    count: number,
    type: string,
    magic: string,
    public advancedMagic: string,
    public killCount: number,
  ) {
    super(count, type, magic);
  }

  useAdvancedMagic(): string {
    return `Using ${this.advancedMagic} advanced magic`;
  }

  useBasicMagic(): string {
    return `Using ${this.magic} basic magic`;
  }
}

const advance = new AdvancedHumanoid(10, "infantry", "fire", "ice", 5);
console.log(advance.useMagic());
