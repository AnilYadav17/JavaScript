// ==========================================
// 1. Arrays
// ==========================================

let y = new Array(10, 20, 30, 40, 50)
console.log(y)

console.log(y[10])


let student = [101, "Anil", [79, 47, 67], { city: "Hyd" }]
console.log(student[0])
console.log(student[3].city)
console.log(student.length)
console.log(student[student.length - 1])

let arr = [10, 20]
arr[5] = [40]
console.log(arr)
console.log(arr.length)
console.log(arr[3])

// ==========================================
// 2. METHODS
// ==========================================
console.log("\n--- i) PUSH Method----")
let x = [1, 2]
x.push(3)
console.log(x)

console.log("\n--- ii) POP Method----")
x.pop()
console.log(x)


console.log("\n--- iii) UNSHIFT Method ----")
x.unshift(0)
console.log(x)

console.log("\n---iv) SHIFT Method ----")
let r = x.shift()
console.log(r)
console.log(x)

console.log("\n---v) CONCAT Method ----")
let y1 = [1, 2]
let y2 = [3, 4]
let y3 = y1.concat(y2)
console.log(y3)

// console.log("\n---vi) SORT Method ----")
// let s = [40, 10, 50, 20, 30]
// s.sort()
// console.log(s)

// console.log("\n---vii) REVERSE Method ----")
// s.reverse()
// console.log(s)

// console.log("\n---viii) SLICE Method ----")
// let sl = s.slice(1, 3)
// console.log(sl)

// console.log("\n---ix) SPLICE Method ----")
// let sp = s.splice(1, 3)
// console.log(sp)
// console.log(s)

// console.log("\n---x) FILTER Method ----")
// let f = s.filter(function (x) {
//     return x > 20
// })
// console.log(f)

// console.log("\n---xi) MAP Method ----")
// let m = s.map(function (x) {
//     return x * 2
// })
// console.log(m)

// console.log("\n---xii) REDUCE Method ----")
// let r1 = s.reduce(function (x, y) {
//     return x + y
// })
// console.log(r1)



// 
// 3. ITERATING ELEMENTS
//

let a = [10, 40, 3, 4, 6]
for (let i = 0; i < a.length; i++) {
    console.log(i, a[i])
}

let i = 0
while (i < a.length) {
    console.log(i, a[i])
    i++
}

for (let i of a) {
    console.log(i)
}

a.forEach(function (e, i) {
    console.log(i, e)
})

a.forEach((e, i, a) => {
    console.log(i, e, a)
})


for (let i in a) {
    console.log(i, a[i])
}