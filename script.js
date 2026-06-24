let numbers = [1, 2, 3, 4, 5];

// 1. sum
let sum = numbers.reduce(function(total, num) {
  return total + num;
}, 0);
console.log("Sum of the numbers:", sum);

// 2. add number at end
numbers.push(6);
console.log("Array after adding a new number:", numbers);

// 3. remove first number
numbers.shift();
console.log("Array after removing the first number:", numbers);

// 4. reverse array
let reversed = numbers.slice().reverse();
console.log("Reversed array:", reversed);

// 5. check if 5 exists
console.log("Does the array contain 5?", numbers.includes(5));

// 6. multiply by 2
let newArr = reversed.map(function(num) {
  return num * 2;
});
console.log("New array with numbers multiplied by 2:", newArr);

// 7. numbers greater than 3
let greater = numbers.filter(function(num) {
  return num > 3;
});
console.log("Numbers greater than 3:", greater);

// 8. first number divisible by 2
let firstEven = numbers.find(function(num) {
  return num % 2 === 0;
});
console.log("First number divisible by 2:", firstEven);