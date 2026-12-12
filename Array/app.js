// Task 1: Student Names
let students = ["Ali", "Ahmed", "Sara"];

let [student1, student2, student3] = students;

console.log(student1);
console.log(student2);
console.log(student3);

// Task 2: Fruits
let fruits = ["Apple", "Mango", "Banana"];

let [fruit1, fruit2, fruit3] = fruits;

console.log(fruit1);
console.log(fruit2);
console.log(fruit3);

// Task 3: Employee Information
let employee = ["Rida", 20, "Designer"];

let [namee, agee, job] = employee;

console.log(namee);
console.log(agee);
console.log(job);

// Task 4: Student Information
let student = {
    name: "Ali",
    age: 18,
    course: "JavaScript"
};

let { name, age, course } = student;

console.log(name);
console.log(age);
console.log(course);

// Task 5: Product Details
let product = {
    productName: "Laptop",
    price: 50000,
    color: "Black"
};

let { productName, price, color } = product;

console.log(productName);
console.log(price);
console.log(color);

// Task 6: User Information
let user = {
    username: "Rida",
    email: "rida@gmail.com",
    city: "Karachi"
};

let { username, email, city } = user;

console.log(username);
console.log(email);
console.log(city);

// Task 7: Addition
function calculate(a, b, callback) {
    let result = a + b;
    callback(result);
}

function showResult(result) {
    console.log("Addition:", result);
}

calculate(10, 20, showResult);

// Task 8: Greeting
function greeting(name, callback) {
    callback(name);
}

function sayHello(name) {
    console.log("Hello " + name);
}

greeting("Rida", sayHello);

// Task 9: Shopping Bill
function bill(price, callback) {
    let total = price + 100;
    callback(total);
}

function showBill(total) {
    console.log("Total Bill:", total);
}

bill(500, showBill);



// Task 10: Map Method
let numbers = [1, 2, 3, 4, 5];

let doubleNumbers = numbers.map(function(num) {
    return num * 2;
});

console.log(doubleNumbers);


// Task 11: Filter Method
let ages = [12, 18, 20, 15, 25];

let adults = ages.filter(function(age) {
    return age >= 18;
});

console.log(adults);


// Task 12: Reduce Method
let prices = [100, 200, 300, 400];

let total = prices.reduce(function(sum, price) {
    return sum + price;
}, 0);

console.log("Total Price:", total);
