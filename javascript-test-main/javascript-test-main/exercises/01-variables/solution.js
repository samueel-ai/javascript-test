const {
  createPersonInfo,
  calculateAge,
  formatFullName,
  checkAdult,
  convertTemperature,
  createGreeting
} = require('./solution');

// Test Task 1
console.log('Person Info:', createPersonInfo());

// Test Task 2
console.log('Age for birth year 2000:', calculateAge(2000));

// Test Task 3
console.log('Full Name:', formatFullName('Jane', 'Doe'));

// Test Task 4
console.log('Is 20 an adult?', checkAdult(20));
console.log('Is 16 an adult?', checkAdult(16));

// Test Task 5
console.log('25°C in Fahrenheit:', convertTemperature(25));

// Test Task 6
console.log(createGreeting('Alex', 'morning'));