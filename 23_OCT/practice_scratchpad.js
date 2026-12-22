/*

// (`==`, `===`, `!=`, `!==`, `>`, `<`, `>=`, `<=`)

let a = 10;
let b = 10;

console.log(a == b)
console.log(a === b)
console.log(a !== b)


a += b
console.log(typeof (a))


// BITWISE OPERATOR
console.log("\n---THIS IS BITWISE OPERATOR")
console.log(5 & 3)   // 1
console.log(5 | 3)   // 7
console.log(5 ^ 3)   // 6
console.log(~5)   // -6
console.log(6 << 1) // 6 * 2**1
console.log(6 << 3) // 6 *  2**2=


console.log(7 << 3)

console.log(4 << 4)

console.log(16 >> 3)


console.log(4 << 5)

console.log(135 >> 4)


console.log("---THIS IS FOR LOOP")
for (let i = 1; i <= 5; i++) {
    console.log(i)
}

console.log("--THIS IS WHILE LOOP")
let i = 1
while (i <= 10) {
    console.log(i);
    i++;
}
console.log("--THIS IS DO WHILE LOOP")
let j = 1
do {
    console.log(j);
    j++;
} while (j <= 10)

console.log("--THIS IS FOR-IN LOOP")

fruits = ["Apple", "Mango"]
for (fruit of fruits) {
    console.log(fruit)
}

console.log("--THIS IS BREAK STATEMENT")
for (let i = 1; i <= 5; i++) {
    if (i == 3) break
    console.log(i)
}

console.log("--THIS IS CONTINUE STATEMENT")
for (let i = 1; i <= 5; i++) {
    if (i == 3) continue
    console.log(i)
}
console.log(add(1, 2))
*/
// ----------------------------------


let s = 'Asnbssbs🕸'
console.log(s)
console.log(s.length)

console.log(s.charAt(8))
console.log(s.at(-1))
console.log(s[8])
console.log(s.charCodeAt(8))
console.log(s.codePointAt(0))
console.log("\n")

let icon = "🕸";
let code = icon.codePointAt(0);
console.log(code);



console.log("\n")
let text = "HELLO WORLD";

// Try to change the first letter to "A"
try {
    text[0] = "A";
} catch (err) {
    text = err.message
}
console.log(text);


let a = "Anil"
let b = 'Yadav'

let c = a.concat(" and ", b)
console.log(c)


console.log(0 > 1 || 1 > 0)

console.log(1 > 0 && 0 > 1)