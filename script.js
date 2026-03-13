//Arithmetic Operators Example

// 1. Total price of items in e-commerce cart
let item1 = 500;
let item2 = 300;
let item3 = 200;

let totalPrice = item1 + item2 + item3;
console.log("Total Cart Price:", totalPrice);

// 2. Calculate discounted price (10% coupon)
let originalPrice = 1000;
let discount = originalPrice * 0.1;
let discountedPrice = originalPrice - discount;

console.log("Price after 10% discount:", discountedPrice);

// 3. Total bill including 18% tax
let billAmount = 2000;
let tax = billAmount * 0.18;
let totalBill = billAmount + tax;

console.log("Total Bill with 18% Tax:", totalBill);

// 4. BMI Calculator
let weight = 60; // kg
let height = 1.6; // meters

let bmi = weight / (height * height);
console.log("BMI:", bmi);

// 5. Monthly salary after tax deduction
let salary = 50000;
let salaryTax = salary * 0.1;
let salaryAfterTax = salary - salaryTax;

console.log("Salary after Tax:", salaryAfterTax);

// 6. Average rating from 5 users
let rating1 = 4;
let rating2 = 5;
let rating3 = 3;
let rating4 = 4;
let rating5 = 5;

let averageRating = (rating1 + rating2 + rating3 + rating4 + rating5) / 5;
console.log("Average Rating:", averageRating);

// 7. Shopping delivery charge calculator
let orderAmount = 800;
let deliveryCharge;

if (orderAmount > 1000) {
  deliveryCharge = 0;
} else {
  deliveryCharge = 100;
}

console.log("Delivery Charge:", deliveryCharge);

// 8. Simple Interest Calculator
let principal = 10000;
let rate = 5;
let time = 2;

let simpleInterest = (principal * rate * time) / 100;
console.log("Simple Interest:", simpleInterest);

// 9. Remaining balance after withdrawal
let balance = 5000;
let withdrawAmount = 1500;

let remainingBalance = balance - withdrawAmount;
console.log("Remaining Balance:", remainingBalance);

// 10. Time converter (minutes to hours and minutes)
let minutes = 130;

let hours = Math.floor(minutes / 60);
let remainingMinutes = minutes % 60;

console.log("Time:", hours + " hours " + remainingMinutes + " minutes");

// If-Else Statements Example

// 11. Login system (username & password check)
let username = "admin";
let password = "1234";

if (username === "admin" && password === "1234") {
  console.log("Login Successful");
} else {
  console.log("Invalid Username or Password");
}

// 12. Website age restriction (block users under 18)
let age = 16;

if (age >= 18) {
  console.log("Access Allowed");
} else {
  console.log("Access Denied (Under 18)");
}

// 13. Discount system based on order amount
let orderValue = 250;

if (orderValue > 200) {
  console.log("20% Discount Applied");
} else if (orderValue > 100) {
  console.log("10% Discount Applied");
} else {
  console.log("No Discount");
}

// 14. Grade checker based on marks
let marks = 75;

if (marks >= 80) {
  console.log("Grade A");
} else if (marks >= 60) {
  console.log("Grade B");
} else if (marks >= 40) {
  console.log("Grade C");
} else {
  console.log("Fail");
}

// 15. Weather advisory system
let weather = "rainy";

if (weather === "hot") {
  console.log("Drink more water");
} else if (weather === "cold") {
  console.log("Wear warm clothes");
} else if (weather === "rainy") {
  console.log("Take an umbrella");
} else {
  console.log("Weather is normal");
}
