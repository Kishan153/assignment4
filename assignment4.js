/*
Name: Kishan Patel
Assignment 4: JavaScript Function Practice

Description: This file has four functions.
Two functions find the largest and smallest of three numbers.
One function adds "a" or "an" before a word.
One function counts how many times a letter appears in some text.
The test calls under each function display the values that it returns.

To run the file, open a terminal in this folder and type: node assignment4.js
Every function returns its result.
All console.log calls are outside the functions, in the test sections.
Each test shows the expected value next to the value the function returned.
*/

// Task 1: Find the maximum of three numbers

console.log("The maximum of three numbers:");

/*
Returns the largest of three numbers using my own comparisons.
Math.max is not used because this task does not allow it.
I compare with greater than or equal to, not just greater than.
This keeps repeated values working, such as 7, 7 and 2.
With only greater than, 7 is not greater than 7, so both checks fail.
The function would then wrongly return 2 instead of 7.
*/
function calculateMax(num1, num2, num3) {
    if (num1 >= num2 && num1 >= num3) {
        return num1;
    } else if (num2 >= num1 && num2 >= num3) {
        return num2;
    } else {
        // If neither of the first two numbers is the largest, the third one must be.
        return num3;
    }
}

/*
Test calls for Task 1.
Tests 1 to 5 are the sample calls from the instructions.
Tests 6 and 7 are my own.
Together they put the largest number in each of the three positions.
They also cover repeated numbers, equal numbers and negative numbers.
*/
console.log("Max Test 1: expected 31, got", calculateMax(13, 31, 26));
console.log("Max Test 2: expected 8, got", calculateMax(8, 3, 5));
console.log("Max Test 3: expected 12, got", calculateMax(4, 6, 12));
console.log("Max Test 4: expected 7, got", calculateMax(7, 7, 2));
console.log("Max Test 5: expected -3, got", calculateMax(-8, -3, -6));
console.log("Max Test 6: expected 4, got", calculateMax(4, -11, -2));
console.log("Max Test 7: expected 9, got", calculateMax(9, 9, 9));

// Task 2: Find the minimum of three numbers

console.log("The minimum of three numbers:");

/*
Returns the smallest of three numbers using my own comparisons.
Math.min is not used because this task does not allow it.
This works the same way as Task 1, with the comparisons reversed.
I compare with less than or equal to, so repeated values still work.
*/
function calculateMin(num1, num2, num3) {
    if (num1 <= num2 && num1 <= num3) {
        return num1;
    } else if (num2 <= num1 && num2 <= num3) {
        return num2;
    } else {
        // If neither of the first two numbers is the smallest, the third one must be.
        return num3;
    }
}

/*
Test calls for Task 2.
Tests 1 to 5 are the sample calls from the instructions.
Tests 6 and 7 are my own.
Together they put the smallest number in each of the three positions.
They also cover repeated numbers, equal numbers and negative numbers.
*/
console.log("Min Test 1: expected 13, got", calculateMin(13, 31, 26));
console.log("Min Test 2: expected 3, got", calculateMin(8, 3, 5));
console.log("Min Test 3: expected 2, got", calculateMin(4, 6, 2));
console.log("Min Test 4: expected 2, got", calculateMin(7, 7, 2));
console.log("Min Test 5: expected -8, got", calculateMin(-8, -3, -6));
console.log("Min Test 6: expected -11, got", calculateMin(4, -11, -2));
console.log("Min Test 7: expected 9, got", calculateMin(9, 9, 9));

// Task 3: Add "a" or "an" before a word

console.log("Add article before a word:");

/*
Returns "an" or "a", then one space, then the word.
It uses the simple rule from the instructions.
Only the first letter is checked, not how the word sounds.
*/
function addArticle(word) {
    /*
    The first letter is at position 0, because string positions start at 0.
    toLowerCase makes a lowercase copy of that one letter.
    This means a capital A and a small a are treated the same.
    The original word is not changed, so it keeps its capital letters.
    */
    let firstLetter = word[0].toLowerCase();

    // The two bars mean "or", so one matching vowel is enough.
    if (firstLetter === "a" ||
        firstLetter === "e" ||
        firstLetter === "i" ||
        firstLetter === "o" ||
        firstLetter === "u"
    ) {
        return `an ${word}`;
    } else {
        return `a ${word}`;
    }
}

/*
Test calls for Task 3.
Tests 1 to 5 are the sample calls from the instructions.
Test 6 is my own word in all capital letters that starts with a vowel.
Test 7 is my own lowercase word that starts with a consonant.
*/
console.log("Article Test 1: expected returned value: an egg, got", addArticle("egg"));
console.log("Article Test 2: expected returned value: a car, got", addArticle("car"));
console.log("Article Test 3: expected returned value: an Apple, got", addArticle("Apple"));
console.log("Article Test 4: expected returned value: a Book, got", addArticle("Book"));
console.log("Article Test 5: expected returned value: an umbrella, got", addArticle("umbrella"));
console.log("Article Test 6: expected returned value: an EAGLE, got", addArticle("EAGLE"));
console.log("Article Test 7: expected returned value: a dog, got", addArticle("dog"));

// Task 4: Count occurrences of a letter

console.log("Count occurrences of a letter:");

/*
Counts how many times one letter appears in the text.
The count starts at 0.
A for loop visits every character, from the first position to the last.
Each time a character matches the letter, the count goes up by 1.
After the loop has checked every character, the count is returned.
The check does not use toLowerCase, so it is case sensitive.
This means a capital A and a small a count as different characters.
Empty text has a length of 0, so the loop never runs and 0 is returned.
*/
function checkForCharOccurrence(text, letter) {
    let count = 0;

    for (let i = 0; i < text.length; i++) {
        let currentLetter = text[i];

        if (currentLetter === letter) {
            count = count + 1;
        }
    }

    return count;
}

/*
Test calls for Task 4.
Tests 1 to 6 are the sample calls from the instructions.
Test 7 is my own text where every character matches.
Test 8 is my own test that only the capital letter O is counted.
*/
console.log("Occurrences Test 1: expected returned value: 4, got", checkForCharOccurrence("mississippi", "s"));
console.log("Occurrences Test 2: expected returned value: 3, got", checkForCharOccurrence("banana", "a"));
console.log("Occurrences Test 3: expected returned value: 0, got", checkForCharOccurrence("hello", "z"));
console.log("Occurrences Test 4: expected returned value: 2, got", checkForCharOccurrence("Apple", "p"));
console.log("Occurrences Test 5: expected returned value: 1, got", checkForCharOccurrence("AaA", "a"));
console.log("Occurrences Test 6: expected returned value: 0, got", checkForCharOccurrence("", "a"));
console.log("Occurrences Test 7: expected returned value: 4, got", checkForCharOccurrence("aaaa", "a"));
console.log("Occurrences Test 8: expected returned value: 1, got", checkForCharOccurrence("Ontario", "O"));

/*
Learning notes and AI use.

I used Claude, an AI tutor, to learn the concepts, not to write my four functions.
It explained returning a value compared with displaying a value.
It also explained comparisons, string positions, toLowerCase and for loops.
It used separate practice examples, such as counting the vowels in a word.
It reviewed the code I wrote and pointed out problems for me to fix.

What I learned from fixing my own mistakes:

First, my first version of calculateMax returned a sentence, such as "Max number is 31".
That is text, not the number 31, so other code could not do maths with it.
I changed each return to give back only the number.
I moved the wording into my test labels instead.

Second, in checkForCharOccurrence I first put the return inside the loop.
The function stopped after the first character and returned 0 for mississippi.
I moved the return to after the loop.

Third, I first wrote the loop counter without the word let.
That creates a global variable that the whole file can see.
I added let, so the counter only exists inside the loop.

How I checked my understanding:
I ran the file with Node.js after each change.
I compared every expected value with the value the function returned.
I followed a round by round table of a loop to see how the count changes.
Claude also helped me write the explanatory comments in this file.

References that helped:
MDN, Useful string methods:
https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Useful_string_methods
MDN, toLowerCase:
https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/toLowerCase
*/