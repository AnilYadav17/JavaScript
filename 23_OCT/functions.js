// ==========================================
// 1. ARROW FUNCTIONS
// ==========================================
console.log("\n--- Arrow Functions ---");

const add = (a, b) => a + b;
console.log(add(10, 20));

const add1 = (a, b) => {
    console.log("Hello");
    const c = a + b;
    return c;
};
console.log(add1(20, 30));

const fun = a => a.length;
console.log(fun([10, 20, 30]));


// ==========================================
// 2. DEFAULT PARAMETERS
// ==========================================
console.log("\n--- Default Parameters ---");

function hello(name = "Default") {
    console.log(name);
}

hello();
hello("Anil");
hello(undefined);
hello(null);


// ==========================================
// 3. REST PARAMETERS
// ==========================================
console.log("\n--- Rest Parameters ---");

function calculate(a, b, ...numbers) {
    console.log("a:", a);
    console.log("b:", b);
    console.log("Remaining numbers:", numbers);
}

calculate(1, 2, 3, 4, 5);


// ==========================================
// 4. ARGUMENTS OBJECT
// ==========================================
console.log("\n--- Arguments Object ---");

function displayArguments() {
    console.log(arguments);
    console.log(typeof arguments);
    console.log(arguments.length);
    console.log(arguments[0]);
}

displayArguments(1, 2, 3);


// ==========================================
// 5. CALLBACK FUNCTIONS
// ==========================================
console.log("\n--- Callback Functions ---");

function process(name, callbackFunction) {
    console.log("Process started");
    callbackFunction(name);
}

function greet(name) {
    console.log(name + " is here");
}

process("Anil", greet);


// ==========================================
// 6. CALLBACKS FOR DIFFERENT OPERATIONS
// ==========================================
console.log("\n--- Callback Operations ---");

function calculateOperation(a, b, calculationType) {
    return calculationType(a, b);
}

function add2(a, b) {
    return a + b;
}

function sub(a, b) {
    return a - b;
}

console.log(calculateOperation(10, 20, add2));
console.log(calculateOperation(10, 20, sub));


// ==========================================
// 7. SETTIMEOUT()
// ==========================================
console.log("\n--- setTimeout() ---");

console.log("Hello");

setTimeout(() => {
    console.log("Hello guys!");
}, 3000);

console.log("Namaste");

setTimeout(function (name) { console.log("I'm back!") }, 5000, "Anil")


// ==========================================
// 8. SETINTERVAL()
// ==========================================
console.log("\n--- setInterval() ---");

console.log("Code Started")
setInterval(function () {
    console.log("code running....")
}, 2000)
console.log("code ended")

// ==========================================
// 9. CLEARINTERVAL()
// ==========================================
console.log("code started")
let count = 1

let Id = setInterval(() => {
    console.log(count)
    count++
    if (count == 5) {
        clearInterval(Id)
        console.log("Interval Stopped")
    }
}, 1000)
console.log("code ended")
