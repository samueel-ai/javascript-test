const {
  createNumberArray,
  addToEnd,
  removeFromStart,
  findLargest,
  filterEvenNumbers,
  sumArray
} = require('./solution');

// Test Task 1
console.log('Number Array:', createNumberArray()); // [1, 2, 3, 4, 5]

// Test Task 2
console.log('Add to End:', addToEnd([1, 2, 3], 4)); // [1, 2, 3, 4]

// Test Task 3
console.log('Remove from Start:', removeFromStart([10, 20, 30])); // 10

// Test Task 4
console.log('Find Largest:', findLargest([5, 9, 2, 11, 3])); // 11

// Test Task 5
console.log('Filter Even Numbers:', filterEvenNumbers([1, 2, 3, 4, 5, 6])); // [2, 4, 6]

// Test Task 6
console.log('Sum Array:', sumArray([1, 2, 3, 4])); // 10