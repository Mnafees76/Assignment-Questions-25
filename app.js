///////////////////Assignment Questions (25 Total)/////////////////


// 1) Create three variables: productName (string with value "Laptop"),
//  price (number with value 999.99), and inStock (boolean with value true). 
//  Console.log all three variables in a single statement.

let productName = "Laptop";
let price = 999.99;
let inStock = true;
console.log(productName,price,inStock);


// 2) Mathematical Operations
//    The remainder when 27 is divided by 4

let remainder = 27 % 4;
console.log(`remainder of 27 divided by 4 ${remainder}`);


// The square of 12 (using exponentiation operator **)

let square = 12 **2;
 console.log("square of 12 :",square);
 
// The result of incrementing 8 by 1 using the ++ operator

let num1 = 8;
num1++;
 console.log("Result ofter incrementing 8: ", num1);

//  The result of decrementing 15 by 2 using the -= operator

let num2 = 15;
num2-=2;
console.log("Result after decrementing 15 by 2: ",num2);



// 3)Create two string variables: firstName = "alex" and lastName = "SMITH".
//  Concatenate them with a space, then convert the result to proper case
// (first letter uppercase, rest lowercase). Also find the total length of 
// the full name.
 let fastName ="Muhammad";
 let lastName = "Nafees";
 let fullName = fastName + " " + lastName;

 let properCaseName = fullName.charAt(0).toUpperCase() + fullName.slice(1).toLowerCase();
 let nameLength = fullName.length;
 
 console.log("Original Full Name:", fullName);       
console.log("Proper Case Name:", properCaseName);   
console.log("Total Length:", nameLength);


// 4) Write an if-else statement that checks a temperature
//    variable. If temperature is above 30, console.log "Hot day".
//    If between 20 and 30 (inclusive), console.log "Pleasant day".
//    Otherwise, console.log "Cold day".
//    Test with temperature = 25.

let  temperature = 25;

if (temperature > 30){
    console.log("Hot day");   
}
else if (temperature >= 20 && temperature <= 30){
    console.log("Pleasant day");
    
}
 else{
    console.log("cold day");
 }


//  5) Create three comparison operations:

// Check if 15 is strictly equal to "15"
// Check if 20 is greater than 15 AND less than 25
// Check if 10 is not equal to 10 OR 5 is greater than 3


let Check1 = (25 === "15");
 console.log("Is 15 strictly equal to '15'?", Check1);
 

let Check2 = (20 > 15 && 20 < 25);
 console.log("Is 20 > 15 and 20 < 20?",Check2);

 let Check3 = (10!= 10 || 5> 3);
  console.log("Is 10 != 10 or 5 > 3 ?",Check3);
  
// 6)Create an array colors with values ["red", "green", "blue"]. Then:
// Add "yellow" to the end
// Remove the first element
// Insert "purple" at index 1
// Console.log the final array and its length
 
let colors =["red","green","blue"]
colors.push("yellow");
colors.shift();
colors.splice(1,0 ,"purple")
 console.log("Final array",colors);
  console.log("Array length",colors.length);
 

//   7) Start with array fruits = ["apple", "banana", "cherry", "date", "elderberry"]. Use splice() to:

// Remove "cherry"
// Replace "date" with "dragonfruit"
// Extract the middle 3 elements into a new array

let fruits = ["apple", "banana", "cherry", "date", "elderberry"];
fruits.splice(2,1);

fruits.splice(2,1,"dragonfruit");

let middleFruits = fruits.splice(1,3);

console.log("Extracted Middle 3 Array:",middleFruits);
console.log("Remainiing Original Array:", fruits);

// 8)Write a for loop that prints numbers from 1 to 10,
//  but skips number 5 using continue, and stops at 8 using break. Also calculate
//  the sum of all printed numbers.


let sum = 0;
 for (let i = 1; i<= 10; i++){
    if (i=== 5){
        continue;
 }
 if (i===8){
    break;
 }
 console.log(i);
 sum += i;
} 
console.log("sum of printed numbers:",sum);

// 9)Write nested for loops to create this pattern:

for (let i = 1; i <= 5; i++){
    let row = "";
    for (let j = 1; j <= i; j++){
        row += "*";
    }
    console.log(row);
    
}

// 10) Given text = "The quick brown fox jumps over the lazy dog":

// Find the position of "fox"
// Extract "brown fox" using substring/slice
// Check if the text contains "dog"
// Get the character at position 10

let text = "The quick brown fox jumps over the lazy dog";

let positionOffox = text.indexOf("fox");

let extractedText = text.slice(10,19);

let containsDog = text.includes("dog");

let charAten = text.charAt(10);
console.log("position of 'fox",positionOffox);
console.log("Extracted text:", extractedText);
console.log("Contains 'dog' ?:",containsDog);
console.log( "Character at position 10:", charAtTen);


// 11)Question 11: String Replacement
// Given sentence = "I love JavaScript and JavaScript is awesome":

// Replace the first "JavaScript" with "coding"
// Replace ALL "JavaScript" with "JS"
// Replace "awesome" with uppercase "AWESOME"


let sentence = "I love JavaScript and JavaScript is awesome";

let replaceFirst = sentence.replace("javaScript" , "coding");

let replaceAll = sentence.replaceAll("javaScript","Js");

let replaceUppercase = sentence.replace("awesome", "awesome".toUpperCase());

console.log("Replace First:",replaceFirst);
console.log("Replace All:", replaceAll);
console.log("Replace Uppercase",replaceUppercase);

// 12)Given num = 123.456789:

// Round to 2 decimal places
// Round to nearest integer
// Get the floor value
// Get the ceiling value
// Format to show exactly 4 decimal places


let num = 123.456789;
let roundTwoDecimal = num.toFixed(2);

let roundNearestInt = Math.round(num);

let floorValue = Math.floor(num);

let ceilValue = Math.ceil(num);

let formatFouraDecimal = num.toFixed(4);

console.log("Round to 2 decimal places:", Number(roundTwoDecimal));
console.log("Round to nearest integer:", roundNearestInt);
console.log("Floor value:", floorValue);
console.log("Ceiling value:", ceilValue);
console.log("Exactly 4 decimal places:", formatFourDecimal);

// 13) Generate:
// A random integer between 1 and 100 (inclusive)
// A random decimal between 0 and 1 with 3 decimal places
// A random number between 50 and 75 (inclusive)

let random1to100 = Math.floor(Math.randam()*100)+ 1;
let randamDecimal = Number(Math.random().toFixed(3));
let randam50to75 = Math.floor(Math.random()*(75 - 50 + 1)) + 50;

console.log("Random integer between 1 and 100:", random1to100);
console.log("Random decimal (3 places):", randomDecimal);
console.log("Random number between 50 and 75:", random50to75);

// 14) Perform these conversions:

// Convert string "123" to number
// Convert string "45.67" to decimal (float)
// Convert number 789 to string
// Check the type of "true" after converting to boolean

let num1 = Number("123");
let num2 = parseFloat("45.67");

let str = (789).toString();

let bollVal= "true"== "true";
let checkType = typeof boolVal;

console.log("String '123' to number:", num1);
console.log("String '45.67' to float:", num2);
console.log("Number 789 to string:", str);
console.log("Type after converting 'true' to boolean:", checkType);

// 15)Create a Date object for the current time and:

// Extract the year, month (0-11), and day
// Get the hours in 24-hour format
// Format it as "YYYY-MM-DD"
// Create a specific date for December 25, 2024

let now = new Date();

let year = now.getFullYear();
let month = now.getMonth(); 
let day = now.getDate();

let hours = now.getHours();

let formattedMonth = String(month + 1).padStart(2, '0');
let formattedDay = String(day).padStart(2, '0');
let formattedDate = `${year}-${formattedMonth}-${formattedDay}`;

let specificDate = new Date(2024, 11, 25); 

console.log("Current Year:", year, "| Month (0-11):", month, "| Day:", day);
console.log("Hours (24-hour format):", hours);
console.log("Formatted Date:", formattedDate);
console.log("Specific Date (Dec 25, 2024):", specificDate.toDateString());

// 16)Write a function 
// calculate that takes two numbers and an
//  operator (+, -, *, /) as parameters and returns
//   the result. Handle division by zero by returning "Error: Division by
//  zero".

function calculate(num1, num2, operator) {
    if (operator === "+") {
        return num1 + num2;
    } else if (operator === "-") {
        return num1 - num2;
    } else if (operator === "*") {
        return num1 * num2;
    } else if (operator === "/") {
        if (num2 === 0) {
            return "Error: Division by zero";
        }
        return num1 / num2;
    } else {
        return "Error: Invalid operator";
    }
}


console.log(calculate(10, 5, "+")); 
console.log(calculate(10, 5, "/"));  
console.log(calculate(10, 0, "/")); 

//17) Create a global variable globalCounter
//  = 0. Write a function incrementCounter 
//  that declares a local variable with the
//   same name and increments it, while also 
//   incrementing the global variable. Show the
//    difference after calling the function twice.
let globalCounter = 0;

function incrementCounter() {
    let globalCounter = 0; 
    globalCounter++;
    
    window.globalCounter++; 
}

incrementCounter();
incrementCounter();

console.log("Global Counter (Main):", globalCounter);

// 18)Write a switch statement that takes a number (0-6) and returns the corresponding day name (0=Sunday, 1=Monday, etc.). Include a default case for invalid numbers.

function getDayName(dayNumber) {
    switch (dayNumber) {
        case 0:
            return "Sunday";
        case 1:
            return "Monday";
        case 2:
            return "Tuesday";
        case 3:
            return "Wednesday";
        case 4:
            return "Thursday";
        case 5:
            return "Friday";
        case 6:
            return "Saturday";
        default:
            return "Invalid number. Please enter a number between 0 and 6.";
    }
}


console.log(getDayName(0)); 
console.log(getDayName(3)); 
console.log(getDayName(7));


// 19)Write a while loop that starts at 10 and counts down to 1, printing each number. Then print "Blast off!". Also calculate the factorial of 5 using a while loop.
// Part 1: Countdown
let countdown = 10;

while (countdown >= 1) {
    console.log(countdown);
    countdown--;
}
console.log("Blast off!");


let number = 5;
let factorial = 1;

while (number > 0) {
    factorial *= number;
    number--;
}
console.log("Factorial of 5 is:", factorial);

// 20)Create a do...while loop that simulates asking for a password. Start with enteredPassword = "" and keep "asking" (incrementing a counter) until enteredPassword === "secret123" or 5 attempts are made.

let enteredPassword = "";
let attempts = 0;

do {
    attempts++;
    
  
    if (attempts === 5) {
        enteredPassword = "secret123";
    } else {
        enteredPassword = "wrongPassword" + attempts;
    }
    
    console.log(`Attempt ${attempts}: Entered password is "${enteredPassword}"`);

} while (enteredPassword !== "secret123" && attempts < 5);

if (enteredPassword === "secret123") {
    console.log("Access Granted!");
} else {
    console.log("Access Denied: Too many attempts!");
}

// 21)Given numbers = [12, 45, 78, 23, 56, 89, 34]:

// Use a for loop to find the maximum value
// Use a for loop to calculate the average
// Create a new array with only numbers greater than 50
// Reverse the array without using reverse() method

let numbers = [12, 45, 78, 23, 56, 89, 34];


let max = numbers[0];
for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] > max) {
        max = numbers[i];
    }
}


let sum = 0;
for (let i = 0; i < numbers.length; i++) {
    sum += numbers[i];
}
let average = sum / numbers.length;


let greaterThan50 = [];
for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] > 50) {
        greaterThan50.push(numbers[i]);
    }
}


let reversedNumbers = [];
for (let i = numbers.length - 1; i >= 0; i--) {
    reversedNumbers.push(numbers[i]);
}


console.log("Maximum Value:", max);
console.log("Average:", average);
console.log("Numbers > 50:", greaterThan50);
console.log("Reversed Array:", reversedNumbers);


// 22)Create a function handleClick that:

// Gets a value from an input field with id "username"
// Checks if it's empty and shows an alert if so
// Otherwise, displays "Welcome, [username]!" in a paragraph with id "greeting"
// Resets the input field after greeting


function handleClick() {
  
    let usernameInput = document.getElementById("username");
    let greetingParagraph = document.getElementById("greeting");
    
   
    let usernameValue = usernameInput.value.trim();
    
    
    if (usernameValue === "") {
        alert("Please enter a username!");
    } else {
      
        greetingParagraph.textContent = `Welcome, ${usernameValue}!`;
        
      
        usernameInput.value = "";
    }
}


// 23)Write a function validateForm that:

// Takes email and password as parameters
// Returns true if email contains "@" and password length ≥ 8
// Otherwise returns false with specific error messages
// Test with multiple test cases

function validateForm(email, password) {
    if (!email.includes("@")) {
        console.log("Error: Invalid email format. Must contain '@'.");
        return false;
    }
    
    if (password.length < 8) {
        console.log("Error: Password must be at least 8 characters long.");
        return false;
    }
    
    console.log("Validation Successful!");
    return true;
}

console.log(validateForm("user@example.com", "secure123")); 
console.log(validateForm("userexample.com", "secure123")); 
console.log(validateForm("user@example.com", "123")); 
console.log(validateForm("userexample.com", "123"));


// 24)Create a function convertTemperature that:

// Takes a temperature and a unit ("C" or "F") as parameters
// Converts Celsius to Fahrenheit: (C × 9/5) + 32
// Converts Fahrenheit to Celsius: (F - 32) × 5/9
// Returns the converted value with 1 decimal place

function convertTemperature(temp, unit) {
    if (unit === "C") {
        let fahrenheit = (temp * 9 / 5) + 32;
        return Number(fahrenheit.toFixed(1));
    } else if (unit === "F") {
        let celsius = (temp - 32) * 5 / 9;
        return Number(celsius.toFixed(1));
    } else {
        return "Invalid unit. Use 'C' for Celsius or 'F' for Fahrenheit.";
    }
}

console.log(convertTemperature(37, "C"));   
console.log(convertTemperature(98.6, "F"));

// 25)Create an array cart = [] and write these functions:

// addItem(name, price): Adds item object to cart
// removeItem(name): Removes item by name
// calculateTotal(): Returns sum of all item prices
// applyDiscount(percent): Applies discount to total
// listItems(): Returns array of just item names

let cart = [];

function addItem(name, price) {
    cart.push({ name: name, price: price });
}

function removeItem(name) {
    cart = cart.filter(item => item.name !== name);
}

function calculateTotal() {
    let total = 0;
    for (let i = 0; i < cart.length; i++) {
        total += cart[i].price;
    }
    return total;
}

function applyDiscount(percent) {
    let total = calculateTotal();
    let discountAmount = (total * percent) / 100;
    return Number((total - discountAmount).toFixed(2));
}

function listItems() {
    let names = [];
    for (let i = 0; i < cart.length; i++) {
        names.push(cart[i].name);
    }
    return names;
}

addItem("Laptop", 1200);
addItem("Mouse", 25);
addItem("Keyboard", 45);

console.log("Cart Items:", listItems()); 
console.log("Total Price:", calculateTotal()); 
console.log("Total after 10% Discount:", applyDiscount(10)); 

removeItem("Mouse");
console.log("Cart after removing Mouse:", listItems());