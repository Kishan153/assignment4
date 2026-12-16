// Name: Kishan Patel
// Assignment 4: JavaScript Function Practice
// Description: This file has four functions. Two find the largest and
// smallest of three numbers, one adds "a" or "an" before a word, and one
// counts how many times a letter appears in some text. The test calls at
// the bottom display the values that each function returns.

console.log("Assignment 4 file is running");

// Task 1: Find the maximum of three numbers

console.log("The maximum of three numbers");

function calculateMax(num1, num2, num3) {
    if (num1 >= num2 && num1 >= num3) {
        return num1;
    } else if (num2 >= num1 && num2 >= num3) {
        return num2;
    } else {
        return num3;
    }
}

// Test calls
console.log("Max Test 1: expected 31, got", calculateMax(13, 31, 26));
console.log("Max Test 2: expected 8, got", calculateMax(8, 3, 5));
console.log("Max Test 3: expected 12, got", calculateMax(4, 6, 12));
console.log("Max Test 4: expected 7, got", calculateMax(7, 7, 2));
console.log("Max Test 5: expected -3, got", calculateMax(-8, -3, -6));
console.log("Max Test 6: expected 4, got", calculateMax(4, -11, -2));
console.log("Max Test 7: expected 9, got", calculateMax(9, 9, 9));

// Task 2: Find the minimum of three numbers

console.log("The minimum of three numbers");

function calculateMin(num1, num2, num3) {
    if (num1 <= num2 && num1 <= num3) {
        return num1;
    } else if (num2 <= num1 && num2 <= num3) {
        return num2;
    } else {
        return num3;
    }
}

// Test calls
console.log("Min Test 1: expected 13, got", calculateMin(13, 31, 26));
console.log("Min Test 2: expected 3, got", calculateMin(8, 3, 5));
console.log("Min Test 3: expected 2, got", calculateMin(4, 6, 2));
console.log("Min Test 4: expected 2, got", calculateMin(7, 7, 2));
console.log("Min Test 5: expected -8, got", calculateMin(-8, -3, -6));
console.log("Min Test 6: expected -11, got", calculateMin(4, -11, -2));
console.log("Min Test 7: expected 9, got", calculateMin(9, 9, 9));