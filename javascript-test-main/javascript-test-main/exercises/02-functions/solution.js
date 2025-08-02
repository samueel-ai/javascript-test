const {
  add,
  multiply,
  greetUser,
  calculateTotal,
  createCounter,
  processNumbers
} = require('./solution');

// Test Task 1
console.log('Add 2 + 3:', add(2, 3)); // 5

// Test Task 2
console.log('Multiply 4 * 5:', multiply(4, 5)); // 20

// Test Task 3
console.log(greetUser('Sam')); // Hello, Sam!
console.log(greetUser());      // Hello, Guest!

// Test Task 4
console.log('Total with tax:', calculateTotal(100, 0.08)); // 108

// Test Task 5
const counter = createCounter();
console.log('Counter:', counter()); // 1
console.log('Counter:', counter()); // 2
console.log('Counter:', counter()); // 3

// Test Task 6
console.log('Process Numbers:', processNumbers([1, 2, 3], n => n * 2)); // [2, 4, 6]