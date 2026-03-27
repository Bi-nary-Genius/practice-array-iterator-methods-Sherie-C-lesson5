// Task 1: Using forEach()
let cities = ["Santorini", "Tulum", "Rome", "Dubai", "London"];
cities.forEach(city => {
    console.log(city.toUpperCase());
});
// Expected output: SANTORINI, TULUM, ROME, DUBAI, LONDON

// Task 2: Transforming with map()
let numbers = [1,2,3,4,5];
let squares = numbers.map(num => num ** 2);
console.log(squares); // Expected Output: [ 1, 4, 9, 16, 25 ]

// Task 3: Filtering with filter()
let scores = [85, 42, 90, 75, 30, 100];
let highScores = scores.filter(num => num >= 80);
console.log(highScores); // Expected output: [ 85, 90, 100 ]

// Task 4: Finding with find() and findIndex()
let favoriteFood = ["pizza", "pasta", "saltbread", "tacos", "chocolate"];
let foodFourLetters = favoriteFood.find(food => food.length >4);
let foodIndex = favoriteFood.findIndex(food => food.length > 4);
console.log(foodFourLetters); // Expected output: pizza
console.log(foodIndex); // Expected output: 0

// Task 5: Checking conditions with some() and every()
let temperatures = [70, 80, 90, 98, 100, 120];
let aboveNinety = temperatures.some(temperature => temperature > 90); 
let allAboveFifty = temperatures.every(temperature => temperature > 50);
console.log([allAboveFifty, aboveNinety]); // Expected output: [ true, true ]

// Task 6: Reducing with reduce()
let budget = 10000;
let prices = [4000, 2300, 3000, 2300];
let remaining = prices.reduce((total, price) => total - price, budget);
console.log(remaining); // Expected output: -1600