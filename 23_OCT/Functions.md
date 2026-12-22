<!-- markdownlint-disable -->

### Arrow Functions

```js
syntax:
let functionname = (parameters) => {
    return result
}
```

### Rest parameter 
It allow a function to accept any number of arguments and collect them into an array.

```js
syntax:
function functionname(p1, p2, ...rest) {
    code to be executed
}
```

### ARGUMENT O
Arguments is an array like object containing the arguments passed to a function.

```js
fuction hello() {
    console.log(arguments)
    console.log(typeof arguments)
}
hello(1, 2, 3)
```


### CALLBACK FUNCTIONS 

#### i) callback 

A callback function is a function that is passed as an argument to another function and is executed after the outer function completes its execution.


#### ii) higher order functions

A higher-order function is a function that either takes other functions as arguments or returns a function as its result.


#### iii) Closures




### SET TIME OUT FUNCTION (setTimeout)
It is used to execute a function after a specified amount of time.
It is commonly used when we want to delay an operation.
It is built-in function.
Delay is the time in miliseconds.

```js
syntax:
setTimeout(function, delay);
```
```js
console.log("\n--- setTimeout() ---");

console.log("Hello");

setTimeout(() => {
    console.log("Hello guys!");
}, 3000);

console.log("Namaste");

setTimeout(function(name){console.log("I'm back!")}, 5000, "Anil")
```

### Set Interval Function (setInterval) 
It is built in javascript function that is used to execute a function repeatedly after a specified amount of time.

```js
syntax:
setInterval(function, delay);
```


### CLEAR INTERVAL (clearInterval)
It is used to stop the execution of setInterval.

```js
syntax
```


> Complete higher order functions , reccursion and Closures.