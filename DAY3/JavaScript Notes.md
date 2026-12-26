# JavaScript Notes

These notes cover everything we learned in the first JavaScript lecture. Read them after class, type out every example yourself, and try the practice questions at the end of each lecture.

## Contents

| Lecture | Topic |
| --- | --- |
| 1 | Introduction, console, variables and data types |
| 2 | Operators and conditionals |
| 3 | Loops |
| 4 | Functions and scope |
| 5 | Arrays and array methods |
| 6 | Objects |

## Lecture 1: Introduction, Variables and Data Types

### What is JavaScript?

A website is built with three things:

- **HTML** gives the structure (what is on the page)
- **CSS** gives the style (how it looks)
- **JavaScript** gives the behaviour (what happens when you click, type or scroll)

JavaScript is a programming language. Programming means giving a computer step-by-step instructions.

### Where can we run JavaScript?

1. **Browser console:** press F12 in Chrome and open the Console tab
2. **Script tag:** write code inside `<script>` in an HTML file, or link a file with `<script src='script.js'></script>`
3. **Node.js:** run `node file.js` in the terminal

### console.log()

`console.log()` prints something on the console. We use it to check our code.

```javascript
console.log('Hello World');
console.log(2 + 3); // 5
```

Anything after `//` is a comment. The computer ignores it.

### Variables

A variable is a labelled box that stores a value.

```javascript
let name = 'Tejaswi';
let age = 20;
age = 21;            // let value can change

const country = 'India';
// country = 'USA';  // Error: const value cannot change
```

| Keyword | Can the value change? | When to use |
| --- | --- | --- |
| `let` | Yes | When the value will change later |
| `const` | No | When the value stays fixed |
| `var` | Yes | Old way. Do not use it |

### Rules for variable names

- Must start with a letter, `_` or `$`, not a number
- No spaces allowed
- Names are case-sensitive: `age` and `Age` are different
- Use camelCase: `studentName`, `totalMarks`

### Data types

| Type | Example | Meaning |
| --- | --- | --- |
| String | `'Patna'` | Text, written inside quotes |
| Number | `85`, `99.5` | Whole or decimal numbers |
| Boolean | `true`, `false` | Only two possible values |
| Undefined | `let x;` | A variable with no value given yet |
| Null | `let y = null;` | We set it as empty on purpose |

Use `typeof` to check the type:

```javascript
console.log(typeof 'hello'); // string
console.log(typeof 42);      // number
console.log(typeof true);    // boolean
```

### Be careful: string and number

```javascript
console.log('5' + 3); // 53  (joined as text)
console.log(5 + 3);   // 8
console.log('5' - 3); // 2   (JavaScript converts '5' to a number)
```

### Practice

1. Store your name, age and city in variables and print them.
2. Try to change a `const` value and read the error.
3. Check the type of five different values using `typeof`.

## Lecture 2: Operators and Conditionals

### Arithmetic operators

| Operator | Meaning | Example | Result |
| --- | --- | --- | --- |
| `+` | Add | `10 + 3` | 13 |
| `-` | Subtract | `10 - 3` | 7 |
| `*` | Multiply | `10 * 3` | 30 |
| `/` | Divide | `10 / 2` | 5 |
| `%` | Remainder | `10 % 3` | 1 |
| `**` | Power | `2 ** 3` | 8 |

Shortcuts:

```javascript
let count = 0;
count++;     // count = count + 1
count += 5;  // count = count + 5
```

**Use of `%`:** If `number % 2 === 0`, the number is even.

### Comparison operators

These give `true` or `false`.

| Operator | Meaning |
| --- | --- |
| `>` | Greater than |
| `<` | Less than |
| `>=` | Greater than or equal to |
| `<=` | Less than or equal to |
| `===` | Equal (checks value and type) |
| `!==` | Not equal |

```javascript
console.log(5 == '5');  // true  (checks only value)
console.log(5 === '5'); // false (checks value and type)
```

**Rule:** Always use `===`, not `==`.

### Logical operators

| Operator | Name | Meaning |
| --- | --- | --- |
| `&&` | AND | True only if both sides are true |
| `\|\|` | OR | True if at least one side is true |
| `!` | NOT | Reverses true and false |

```javascript
let age = 22;
let hasID = true;
console.log(age >= 18 && hasID); // true
```

### if, else if, else

```javascript
let marks = 72;

if (marks >= 90) {
  console.log('Grade A');
} else if (marks >= 60) {
  console.log('Grade B');
} else {
  console.log('Grade C');
}
```

JavaScript checks from top to bottom and stops at the first true condition. So the order of conditions matters.

### Ternary operator

A short way to write a simple if-else.

```javascript
let age = 17;
let message = age >= 18 ? 'Can vote' : 'Cannot vote yet';
```

### switch

```javascript
let day = 3;

switch (day) {
  case 1:
    console.log('Monday');
    break;
  case 3:
    console.log('Wednesday');
    break;
  default:
    console.log('Another day');
}
```

Do not forget `break`. Without it, the next cases also run.

### Practice

1. Check whether a number is even or odd.
2. Find the biggest of three numbers.
3. Print a grade for given marks (A, B, C or Fail).
4. Use `switch` to print the day name for a number from 1 to 7.

## Lecture 3: Loops

A loop repeats a block of code many times.

### for loop

```javascript
for (let i = 1; i <= 5; i++) {
  console.log(i);
}
```

A `for` loop has three parts:

1. **Start:** `let i = 1` (where the loop begins)
2. **Condition:** `i <= 5` (the loop runs while this is true)
3. **Update:** `i++` (what changes after each round)

### Multiplication table

```javascript
let n = 5;
for (let i = 1; i <= 10; i++) {
  console.log(n + ' x ' + i + ' = ' + n * i);
}
```

### while loop

```javascript
let count = 1;
while (count <= 3) {
  console.log(count);
  count++;
}
```

- Use `for` when you know how many times to repeat.
- Use `while` when you only know the condition.
- If the condition never becomes false, you get an **infinite loop**. Always update the variable.

### break and continue

```javascript
for (let i = 1; i <= 10; i++) {
  if (i === 3) continue; // skip 3
  if (i === 7) break;    // stop the loop at 7
  console.log(i);
}
// Output: 1 2 4 5 6
```

### Sum pattern

```javascript
let sum = 0;
for (let i = 1; i <= 10; i++) {
  sum = sum + i;
}
console.log(sum); // 55
```

First make an empty total (`sum = 0`), then add to it in every round.

### Practice

1. Print all even numbers from 1 to 20.
2. Find the sum of numbers from 1 to 100.
3. Find the factorial of 5 (5 x 4 x 3 x 2 x 1).
4. FizzBuzz: for 1 to 30, print Fizz for multiples of 3, Buzz for multiples of 5, FizzBuzz for both.

## Lecture 4: Functions and Scope

A function is a block of code with a name that we can use again and again. Think of it as a recipe or a machine: you give an input, and it gives an output.

### Creating and calling a function

```javascript
function greet() {
  console.log('Hello!');
}

greet(); // the function runs only when we call it
```

### Parameters and return

```javascript
function add(a, b) {
  return a + b;
}

let result = add(5, 7);
console.log(result); // 12
```

- **Parameters** (`a`, `b`) are the inputs of a function.
- **return** sends a value out of the function. The function stops at `return`.
- `console.log` only prints. `return` gives back a value that we can use later.

### Arrow functions

A shorter way to write functions.

```javascript
const multiply = (a, b) => {
  return a * b;
};

// One-line version
const square = (n) => n * n;

console.log(multiply(4, 5)); // 20
console.log(square(6));      // 36
```

### Scope

Scope means where a variable can be used.

```javascript
let globalMsg = 'I am global';

function test() {
  let localMsg = 'I am local';
  console.log(globalMsg); // works
  console.log(localMsg);  // works
}

test();
console.log(globalMsg);   // works
// console.log(localMsg); // Error: not defined here
```

- **Global variable:** declared outside, can be used everywhere
- **Local variable:** declared inside a function or a `{ }` block, can be used only there

### Practice

1. Write `isEven(n)` that returns `true` or `false`.
2. Write `findMax(a, b, c)` that returns the biggest number.
3. Write an arrow function `celsiusToFahrenheit(c)` (formula: c \* 9 / 5 + 32).
4. Write a function that returns the factorial of a number.

## Lecture 5: Arrays and Array Methods

An array stores many values in one variable, like a list.

### Creating and accessing

```javascript
let students = ['Arpit', 'Behera', 'Chandan'];

console.log(students[0]);     // Arpit
console.log(students[2]);     // Chandan
console.log(students.length); // 3
console.log(students[students.length - 1]); // last item
```

**Remember:** Index starts from 0. The first item is at index 0.

### Adding and removing items

| Method | What it does |
| --- | --- |
| `push(item)` | Adds at the end |
| `pop()` | Removes from the end |
| `unshift(item)` | Adds at the start |
| `shift()` | Removes from the start |
| `includes(item)` | Checks if the item exists (true or false) |
| `indexOf(item)` | Gives the index of the item (-1 if not found) |

```javascript
students.push('Sohom');
students.pop();
console.log(students.includes('Chandan')); // true
```

### forEach: do something for every item

```javascript
let marks = [45, 78, 90, 33, 67];

marks.forEach((m) => {
  console.log('Marks:', m);
});
```

### map: change every item and make a new array

```javascript
let nums = [1, 2, 3, 4];
let doubled = nums.map((n) => n * 2);
console.log(doubled); // [2, 4, 6, 8]
console.log(nums);    // [1, 2, 3, 4] (original does not change)
```

### filter: keep only the items that pass a test

```javascript
let marks = [45, 78, 90, 33, 67];
let passed = marks.filter((m) => m >= 40);
console.log(passed); // [45, 78, 90, 67]
```

### reduce: turn many values into one

```javascript
let total = marks.reduce((sum, m) => sum + m, 0);
console.log(total); // 313
```

Here `sum` keeps the running total and `0` is the starting value.

### find and sort

```javascript
let firstTopper = marks.find((m) => m > 80);
console.log(firstTopper); // 90

let sorted = [...marks].sort((a, b) => a - b);
console.log(sorted); // [33, 45, 67, 78, 90]
```

For numbers, always write `(a, b) => a - b` inside `sort`. Without it, JavaScript sorts numbers as text.

### Quick comparison

| Method | Returns | Use it when |
| --- | --- | --- |
| `forEach` | Nothing | You just want to do something for each item |
| `map` | New array of the same size | You want to change every item |
| `filter` | New array, possibly smaller | You want only some items |
| `reduce` | A single value | You want a total, count or similar |
| `find` | The first matching item | You want one item |

### Practice

1. Make an array of 5 movies and print each with `forEach`.
2. From `[10, 20, 30, 40]`, make a new array with 5 added to each number.
3. From `[12, 5, 8, 21, 3]`, keep only numbers greater than 10.
4. Find the total of `[100, 250, 75]` using `reduce`.

## Lecture 6: Objects

An object stores related information together as key-value pairs, like an ID card.

### Creating and using an object

```javascript
const student = {
  name: 'Tejaswi',
  age: 22,
  city: 'Patna',
  isPassed: true,
};

console.log(student.name);    // dot notation
console.log(student['city']); // bracket notation

student.age = 20;             // update a value
student.course = 'Btech';   // add a new key
delete student.isPassed;      // delete a key
```

Even if an object is declared with `const`, its inside values can still change. `const` only stops us from replacing the whole object.

### Methods (functions inside objects)

```javascript
const user = {
  name: 'Rohit',
  greet() {
    console.log('Hello, I am ' + this.name);
  },
};

user.greet();
```

`this` means the object itself. So `this.name` is the name of this object.

### Nested objects and arrays

```javascript
const person = {
  name: 'Neha',
  address: { city: 'Delhi', pin: 110001 },
  skills: ['HTML', 'CSS', 'JS'],
};

console.log(person.address.city); // Delhi
console.log(person.skills[1]);    // CSS

console.log(Object.keys(person));   // all keys
console.log(Object.values(person)); // all values
```

### Array of objects

Real websites keep data as a list of objects, like products or students. We use `map`, `filter` and `reduce` on them.

```javascript
const products = [
  { id: 1, name: 'Pen', price: 10 },
  { id: 2, name: 'Notebook', price: 60 },
  { id: 3, name: 'Bag', price: 500 },
];

const cheap = products.filter((p) => p.price < 100);
const names = products.map((p) => p.name);
const total = products.reduce((sum, p) => sum + p.price, 0);
```

### JSON (introduction)

JSON is a text format used to send data over the internet.

```javascript
const obj = { name: 'Aman', age: 21 };

const text = JSON.stringify(obj); // object to text
const back = JSON.parse(text);    // text to object
```

### Practice

1. Make an object with your name, age, city and a hobbies array, then print it.
2. Add a method `intro()` that prints a one-line introduction.
3. Make an array of 5 students (name, marks) and keep only those with marks above 40.
4. Find the average marks of all students using `reduce`.

## Self-Check Questions

1. What is the difference between `let` and `const`?
2. What is the output of `'5' + 3` and `'5' - 3`?
3. What are the three parts of a `for` loop?
4. What is the difference between `return` and `console.log`?
5. What is the difference between `map` and `filter`?
6. How do you get the last item of an array?
7. How do you add a new key to an object?
