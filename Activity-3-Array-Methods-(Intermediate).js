// // Activity 3: Array Methods (Intermediate)

// // Task 7: Use the map method to create a new array where each number is doubled and log the new array.

const number = [1, 2, 3, 4, 5];
console.log(number);


function test(x) {
    return x * 10;
}
console.log(number.map(test))





// //  Task 8: Use the filter method to create a new array with only even numbers and log the new array.

const Even = [1, 2, 3, 4, 5, 6, 7, 8, 9]
console.log(Even);

console.log(Even.filter(checkEvenOdd))

function checkEvenOdd(x) {
    if (x % 2 === 0) {          // x is store all the values
        console.log(`${x} is Even`);
    }
}




// Task 9: Use the reduce method to calculate the sum of all numbers in the array and log the result.

const add =  [1,2,3,4,5,6]
console.log(add);

console.log(add.reduce(addNum))
function addNum(prev, nxt) {    
   return(prev + nxt + 0)
}
