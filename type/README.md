# TypeScript Fundamentals Guide

TypeScript is a superset of JavaScript that adds static type checking and other advanced features. This guide covers the essential TypeScript concepts with practical examples and use cases.

---

## Table of Contents

1. [Basic Types](#basic-types)
2. [Functions](#functions)
3. [Arrays and Tuples](#arrays-and-tuples)
4. [Objects and Enums](#objects-and-enums)
5. [Union Types](#union-types)
6. [Special Types](#special-types)
7. [Interfaces](#interfaces)
8. [Classes](#classes)
9. [Best Practices](#best-practices)

---

## Basic Types

TypeScript provides several basic types to ensure type safety in your code.

### String Type

**Definition:** Represents text data.

**Example:**
```typescript
let username: string = "Alex";
let age: number = 25;

function greet(name: string, age: number): string {
  return `Hello, my name is ${name} and I am ${age} years old.`;
}

console.log(greet(username, age)); 
// Output: Hello, my name is Alex and I am 25 years old.
```

**Use Case:**
- Storing user names, emails, messages, and any text-based data
- Creating user-friendly output messages
- Validating text input from forms

---

### Number Type

**Definition:** Represents numeric values (integers and decimals).

**Example:**
```typescript
let age: number = 25;
let price: number = 19.99;
let hexValue: number = 0x1F; // 31 in decimal

const sum = (a: number, b: number): number => {
  return a + b;
};

console.log(sum(5, 10)); // Output: 15
```

**Use Case:**
- Storing ages, prices, quantities, scores
- Mathematical calculations
- Tracking counters and indices
- API responses with numeric data

---

### Boolean Type

**Definition:** Represents true or false values.

**Example:**
```typescript
let isCool: boolean = true;
let isActive: boolean = false;

function isEligible(age: number): boolean {
  return age >= 18;
}

console.log(isEligible(25)); // Output: true
```

**Use Case:**
- Conditional logic (if/else statements)
- Feature flags
- Authentication status (logged in/out)
- Form validation results

---

## Functions

### Function Declaration with Types

Functions in TypeScript require parameter and return type annotations for better type safety.

**Example:**
```typescript
// Function with parameters and return type
function greet(name: string, age: number): string {
  return `Hello, my name is ${name} and I am ${age} years old.`;
}

// Arrow function
const sum = (a: number, b: number): number => {
  return a + b;
};

console.log(sum(5, 10)); // Output: 15
```

**Use Case:**
- Ensuring functions receive correct parameter types
- Preventing runtime errors
- Making code self-documenting
- Catching bugs during development (type-checking)

---

## Arrays and Tuples

### Array Type

**Definition:** Collection of elements of the same type.

**Syntax Options:**
```typescript
// Method 1: Using square brackets
let pets: string[] = ["dog", "cat", "parrot"];

// Method 2: Using Array generic
let pets2: Array<string> = ["dog", "cat", "parrot"];

// Array of numbers
let scores: number[] = [95, 87, 92];

// Array of booleans
let flags: boolean[] = [true, false, true];
```

**Use Case:**
- Storing lists of users, products, or comments
- Managing collections of similar data
- Building arrays for iteration and mapping

---

### Tuple Type

**Definition:** Fixed-length array with specific types at each position.

**Example:**
```typescript
// Tuple: [string, number]
let basket: [string, number];
basket = ["apple", 5];

// More complex tuple
let user: [string, number, boolean] = ["John", 30, true];

// With optional elements
let response: [string, number?] = ["success"];
```

**Visual Representation:**
```
Tuple Example:
┌─────────────┬───────────┐
│   Index 0   │  Index 1  │
├─────────────┼───────────┤
│  "apple"    │     5     │
│  (string)   │  (number) │
└─────────────┴───────────┘
```

**Use Case:**
- API responses with mixed types (status, code, message)
- Coordinate pairs (x, y)
- Key-value pairs
- Function return values with multiple types

---

## Objects and Enums

### Object Type

**Definition:** Collection of key-value pairs.

**Example:**
```typescript
let wizard: object = {
  a: "Jhon",
};

let student: { name: string; age: number; gpa: number } = {
  name: "Alex",
  age: 20,
  gpa: 3.8
};
```

**Use Case:**
- Representing complex data structures
- API request/response bodies
- Configuration objects

---

### Enum Type

**Definition:** Enumeration allows defining a set of named constants.

**Example:**
```typescript
enum Size {
  Small = 1,
  Medium = 2,
  Large = 3,
}

let sizeName: string | undefined = Size[2];
console.log(sizeName); // Output: "Medium"

// Enum with string values
enum Status {
  Active = "ACTIVE",
  Inactive = "INACTIVE",
  Pending = "PENDING"
}

let currentStatus: Status = Status.Active;
```

**Visual Representation:**
```
Enum Mapping:
┌─────────────┬────────────┐
│   Name      │   Value    │
├─────────────┼────────────┤
│   Small     │     1      │
│   Medium    │     2      │
│   Large     │     3      │
└─────────────┴────────────┘
```

**Use Case:**
- Representing a fixed set of options (sizes, statuses, roles)
- Creating readable code instead of magic numbers
- Role-based access control (Admin, User, Guest)
- Order statuses (Pending, Processing, Completed, Cancelled)

---

## Union Types

**Definition:** A variable can hold multiple types.

**Example:**
```typescript
let sizeName: string | undefined = Size[2];

let ID: string | number;
ID = "ABC123"; // Valid
ID = 12345;    // Valid
ID = true;     // Error: not assignable

function getResult(value: string | number): void {
  if (typeof value === "string") {
    console.log(value.toUpperCase());
  } else {
    console.log(value * 2);
  }
}
```

**Use Case:**
- API responses that might return different types
- Configuration values that can be string or number
- Optional parameters

---

## Special Types

### Any Type ⚠️

**Definition:** Disables type checking. Use with caution!

**Example:**
```typescript
let whatever: any = "aghhhh h hsfsdjkfsdk";
whatever = 42;
whatever = true;
whatever = ["apple", 5]; // All valid but dangerous!
```

**⚠️ Warning:**
- Defeats the purpose of TypeScript
- Can hide bugs at compile time
- Use only as a last resort

**Better Practice:**
```typescript
// Instead of 'any', use specific types
let result: string | number | boolean = "initial";
result = 42;      // OK
result = true;    // OK
result = "hello"; // OK
```

**Use Case:**
- Migrating legacy JavaScript code
- Working with dynamic third-party libraries
- Temporary placeholder (should be replaced later)

---

### Void Type

**Definition:** Indicates a function returns nothing.

**Example:**
```typescript
let sing = (): void => {
  console.log("lalalalalala");
};

sing(); // Prints but returns nothing

function logMessage(message: string): void {
  console.log(message);
  // No return statement needed
}
```

**Use Case:**
- Event handlers that perform actions but don't return values
- Logging functions
- Side-effect functions

---

### Never Type

**Definition:** Represents a function that never returns (infinite loop or throws error).

**Characteristics:**
- Function always throws an error
- Function enters infinite loop
- Cannot be assigned any value

**Example:**
```typescript
// Function that throws an error
let error = (): never => {
  throw new Error("Something went wrong");
};

// Function with infinite loop
let infiniteLoop = (): never => {
  while (true) {
    console.log("Never stops");
  }
};
```

**Visual Flow:**
```
Function Execution Flow:

Normal Function:
  Start → Execute → Return (void, string, etc.)

Never Function:
  Start → Execute → ❌ Throw Error / ∞ Loop
  (Never reaches end)
```

**Use Case:**
- Exhaustive type checking
- Error handler functions
- Utility functions that always throw

---

### Null and Undefined Types

**Definition:** Represent absence of values.

**Example:**
```typescript
let meh: undefined = undefined;
let noo: null = null;

let optional: string | undefined;
optional = "hello";
optional = undefined;

let nullable: string | null = null;
nullable = "world";
```

**Difference:**
| Type | Meaning | Example |
|------|---------|---------|
| `undefined` | No value provided | Parameter not passed |
| `null` | Explicitly no value | Intentionally set to null |

**Use Case:**
- Optional parameters
- API responses that may be missing
- Clearing variables

---

## Interfaces

**Definition:** A contract that defines the structure an object must have.

### Basic Interface

**Example:**
```typescript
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
// Output: Fighting robot army with 10 infantry units and fire magic
console.log(humanoid.useMagic());
// Output: Using fire magic
```

**Interface Diagram:**
```
┌─────────────────────────────────┐
│      Interface: RobotArmy       │
├─────────────────────────────────┤
│ Properties:                     │
│ • count: number                 │
│ • type: string                  │
│ • magic: string                 │
├─────────────────────────────────┤
│ Methods:                        │
│ • fightRobotArmy(): string     │
│ • useMagic(): string           │
└─────────────────────────────────┘
            ▲
            │ implements
            │
┌─────────────────────────────────┐
│   Class: Humanoid               │
├─────────────────────────────────┤
│ ✓ Has all required properties   │
│ ✓ Implements all methods        │
└─────────────────────────────────┘
```

**Use Case:**
- Defining contracts for classes
- Ensuring consistency across implementations
- Creating reusable type definitions
- Documenting expected structure

---

### Advanced Interface with Inheritance

**Example:**
```typescript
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
console.log(advance.useMagic()); // Output: Using fire magic
console.log(advance.useAdvancedMagic()); // Output: Using ice advanced magic
```

**Inheritance Hierarchy:**
```
                    RobotArmy
                       ▲
                       │ implements
                       │
                   Humanoid
                       ▲
                       │ extends
                       │
              AdvancedHumanoid
                       │
                       │ implements
                       ▼
                AdvanceRobotArmy
```

**Use Case:**
- Building complex class hierarchies
- Extending base classes with new functionality
- Multiple interface implementation
- Object-oriented design patterns

---

## Classes

**Definition:** Blueprints for creating objects with properties and methods.

### Class Features

```typescript
class Humanoid implements RobotArmy {
  // Properties
  count: number;
  type: string;
  magic: string;

  // Constructor
  constructor(count: number, type: string, magic: string) {
    this.count = count;
    this.type = type;
    this.magic = magic;
  }

  // Methods
  fightRobotArmy(): string {
    return `Fighting robot army with ${this.count} ${this.type} units and ${this.magic} magic`;
  }

  useMagic(): string {
    return `Using ${this.magic} magic`;
  }
}

// Creating instances
const humanoid = new Humanoid(10, "infantry", "fire");
```

**Class Diagram:**
```
┌────────────────────────────────┐
│        Humanoid Class          │
├────────────────────────────────┤
│ Properties:                    │
│ • count: number                │
│ • type: string                 │
│ • magic: string                │
├────────────────────────────────┤
│ Methods:                       │
│ • constructor(...)             │
│ • fightRobotArmy(): string    │
│ • useMagic(): string          │
├────────────────────────────────┤
│ Instance Example:              │
│ const h = new Humanoid(...)    │
│ h.count = 10                   │
│ h.type = "infantry"            │
│ h.magic = "fire"               │
└────────────────────────────────┘
```

**Use Case:**
- Object-oriented programming
- Encapsulating data and behavior
- Reusing code through inheritance
- Building maintainable applications

---

## Best Practices

### 1. Avoid Using `any`
```typescript
// ❌ Bad
let value: any = "hello";

// ✅ Good
let value: string = "hello";
let value: string | number = "hello";
```

### 2. Use Proper Type Annotations
```typescript
// ❌ Bad
function add(a, b) {
  return a + b;
}

// ✅ Good
function add(a: number, b: number): number {
  return a + b;
}
```

### 3. Leverage Interfaces for Structure
```typescript
// ✅ Good
interface User {
  id: number;
  name: string;
  email: string;
}

function createUser(user: User): void {
  // Handle user creation
}
```

### 4. Use Union Types Instead of `any`
```typescript
// ❌ Bad
function process(input: any): void {
  console.log(input);
}

// ✅ Good
function process(input: string | number): void {
  if (typeof input === "string") {
    console.log(input.toUpperCase());
  } else {
    console.log(input * 2);
  }
}
```

### 5. Prefer Specific Types Over Generic
```typescript
// ❌ Bad
let data: object = { name: "John", age: 30 };

// ✅ Good
interface Person {
  name: string;
  age: number;
}

let data: Person = { name: "John", age: 30 };
```

---

## Summary Table

| Type | Purpose | Example |
|------|---------|---------|
| `string` | Text data | `"hello"`, `'world'` |
| `number` | Numeric values | `42`, `3.14` |
| `boolean` | True/false | `true`, `false` |
| `array` | Collection of same type | `string[]`, `Array<number>` |
| `tuple` | Fixed-length array with types | `[string, number]` |
| `object` | Key-value pairs | `{ name: string }` |
| `enum` | Named constants | `Size.Small` |
| `union` | Multiple types | `string \| number` |
| `void` | No return value | Function with no return |
| `never` | Never returns | Function that throws |
| `null` | Explicitly no value | `null` |
| `undefined` | No value provided | `undefined` |
| `any` | Any type (avoid!) | `any` |

---

## Conclusion

TypeScript provides powerful type safety features that help catch bugs early and make code more maintainable. By following these concepts and best practices, you can write robust, scalable applications with confidence.

**Key Takeaways:**
- Use type annotations to prevent bugs
- Avoid `any` and prefer specific types
- Use interfaces to define contracts
- Leverage classes for object-oriented programming
- Understand when to use special types like `void` and `never`

Happy TypeScripting! 🚀
