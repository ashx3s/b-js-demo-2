"use strict"

console.log("Hello there")
console.log("GENERAL KENOBI!!")


const x = 20

// normal conditional syntax
if (x >= 20) {
  console.log(x, "does not meet the threshold")
} else {
  // `` is used to create Template Literals
  console.log(`${x} meets the threshold`)
}

// ternary operator conditional
// statement to test ? what happens if true : what happens if false
console.log(x < 20 ? "X is less than 20" : "X is Greater than 20")

const n = validateThreshold(100, 5)
console.log("WEIRD JS TEST: ", n)

/* GOAL: A function that can evaluate if a number meets a threshold */
// functions should return values. log that returned value or log from inside a function

function validateThreshold(x, threshold) {
 return x < threshold ? `${x} does not meet the threshold of ${threshold}` : `${x} meets the threshold`
}

const v = validateThreshold(5, 10)

console.log(v.toUpperCase())

// Arrow functions
// must be called AFTER declaration
const add = (a,b) => a + b;

const output = add(5,4)
console.log(output)

// Loops

const arr = [2,3,5,7,11,13,17,23]

// traditional for loop

for (let i = 0; i < arr.length; i++) {
  console.log("Iterator: ", i, arr[i])
}

// for of loop: simpler and easier to read
for (const num of arr) {
  console.log("For Of Example: ", num)
}

// array method forEach to iterate **Most common pattern for looping over data in an array**

arr.forEach((num, index) => console.log("forEach example: ",index, num))

