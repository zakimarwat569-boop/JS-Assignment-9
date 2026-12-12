// 1. add two numbers
function add(a, b) {
    return a + b;
}
console.log(add(3, 5));

// 2. check even or odd
function checkEvenOdd(num) {
    if (num % 2 === 0) return "Even";
    return "Odd";
}
console.log(checkEvenOdd(7));

// 3. celsius to fahrenheit
function toFahrenheit(c) {
    return c * 1.8 + 32;
}
console.log(toFahrenheit(0));

// 4. return full name
function getFullName(first, last) {
    return first + " " + last;
}
console.log(getFullName("Ali", "Khan"));

// 5. square a number
function square(num) {
    return num * num;
}
console.log(square(4));

// 6. count vowels in a string
function countVowels(str) {
    let count = 0;
    let text = str.toLowerCase();
    for (let i = 0; i < text.length; i++) {
        if ("aeiou".includes(text[i])) count++;
    }
    return count;
}
console.log(countVowels("Hello"));

// 7. largest of three numbers without Math.max()
function findMax(a, b, c) {
    if (a >= b && a >= c) return a;
    if (b >= a && b >= c) return b;
    return c;
}
console.log(findMax(3, 9, 5));

// 8. reverse a string
function reverseString(str) {
    let rev = "";
    for (let i = str.length - 1; i >= 0; i--) {
        rev += str[i];
    }
    return rev;
}
console.log(reverseString("abc"));

// 9. palindrome check
function isPalindrome(word) {
    let clean = word.toLowerCase();
    return clean === reverseString(clean); // reuse reverseString
}
console.log(isPalindrome("Madam"));

// 10. factorial of a number
function factorial(n) {
    let result = 1;
    for (let i = 1; i <= n; i++) {
        result *= i;
    }
    return result;
}
console.log(factorial(5));

// 11. largest number in array
function largestInArray(arr) {
    let max = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) max = arr[i];
    }
    return max;
}
console.log(largestInArray([10, 45, 22, 8]));

// 12. return even numbers only
function getEvens(arr) {
    let evens = [];
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] % 2 === 0) evens.push(arr[i]);
    }
    return evens;
}
console.log(getEvens([1, 2, 3, 4]));

// 13. sum of array numbers
function sumArray(arr) {
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
        sum += arr[i];
    }
    return sum;
}
console.log(sumArray([1, 2, 3]));

// 13 (b). calculate discount price
function discountPrice(price, discountPercent) {
    let discount = (price * discountPercent) / 100;
    return price - discount;
}
console.log(discountPrice(100, 20));

// 14. generate 4-digit OTP (1000 to 9999)
function generateOTP() {
    return Math.floor(1000 + Math.random() * 9000);
}
console.log(generateOTP());

// 15. count words in a sentence
function countWords(sentence) {
    let trimmed = sentence.trim();
    if (trimmed === "") return 0;
    return trimmed.split(" ").length;
}
console.log(countWords(" Hello world "));

// 16. student grade calculator
function getGrade(marks) {
    if (marks >= 90) return "A";
    if (marks >= 75) return "B";
    if (marks >= 50) return "C";
    return "Fail";
}
console.log(getGrade(82));

// 17. voting eligibility
function checkVote(age) {
    if (age >= 18) return "Eligible";
    return "Not Eligible";
}
console.log(checkVote(17));
