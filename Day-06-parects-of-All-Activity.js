// 1. **Task 1:** Created an array of numbers from 1 to 5 and logged the array to the console.

const number = [1,2,3,4,5]
console.log(number);

// 2. **Task 2:** Accessed the first and last elements of the array and logged them to the console.

const num = [10,20,30,40,50]
console.log(num);

const firstEle = num[0];  // Access the First Element
const lastElement = num[num.length - 1]

console.log(`First Element is=${firstEle} last Element is =${lastElement} `);

// 3. **Task 3:** Used the `push` method to add a new number to the end of the array and logged the updated array.

const cars = ["Toyota", "BMW", "Sonata"]
console.log(cars);  // Before Push

cars.push("ode")
console.log(cars);  // ofter push

// 4. **Task 4:** Used the `pop` method to remove the last element from the array and logged the updated array.

const fruits = ["mango", "Grapes", "Banana"]
console.log(fruits);  // Before pop.

fruits.pop()
console.log(fruits);  // ofter pop.

// 5. **Task 5:** Used the `shift` method to remove the first element from the array and logged the updated array.

const mobiles = ["sumsung", "infinix", "iphone"]
console.log(mobiles);

mobiles.shift()
console.log(mobiles);   // Remove the sumsung

mobiles.unshift("sumsung")
console.log(mobiles);   // again add the sumsung

const slice = mobiles.slice(0, 2)  // return 1 and the 2 only
console.log(slice);

mobiles.splice(1,1)   // Delete from 0 to 2
console.log(mobiles);  // remove infinix

mobiles.splice(1,0,"Google")  // add before the sumsug and 0 remove then add the Google
console.log(mobiles);

// 7. **Task 7:** Used the `map` method to create a new array where each number is doubled and logged the new array.

const doubleNum = [10, 20, 30, 40, 50];
console.log(doubleNum);
doubleNum.map(exponential);

function exponential(num) {
  console.log(num * 2);
}

// 8. **Task 8:** Used the `filter` method to create a new array with only even numbers and logged the new array.

const EvenNumber = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
console.log(EvenNumber);

EvenNumber.map(checkEven);

function checkEven(num) {
  // console.log(num);   num can store all the values of EvenNumber
  if (num % 2 === 0) {
    console.log(`${num} is Even`);
  }
}

// 9. **Task 9:** Used the `reduce` method to calculate the sum of all numbers in the array and logged the result.

const myNum = [1, 2, 3, 4, 5];
console.log(myNum);

console.log(myNum.reduce(addNumber));

function addNumber(prev, next) {
  return prev + next, 0;  // 0 mean start from 0.
}

// 10. **Task 10:** Used a `for` loop to iterate over the array and logged each element to the console.

const Arr = [1, 2, 3, 4, 5, 6, 7, 8, 9];
console.log(Arr); // Before Iteration

for (let i = 0; i <= 9; i++) {
  console.log(`i = ${i}`); // ofter iteration
}


//  11. **Task 11:** Used the `forEach` method to iterate over the array and logged each element to the console.

const myNumber = [10, 20, 30, 40, 50, 60, 70, 80];
console.log(myNumber); // Before Iteration

myNumber.forEach((element) => {
  console.log(`element = ${element}`); // ofter iteration
});
