// number 

let age = 21;
console.log(age) // 21
console.log(typeof (age)) // number

// bigint

var a = BigInt("678")
console.log(a) // 678n - n is like a suffix to indicate that this is a BigInt
console.log(typeof (a)) // bigint

// string 

var name = "John";
console.log(name) // John
console.log(typeof (name)) // string

// null

const v = null;
console.log(v) // null
console.log(typeof (v)) // object - this is a bug in JavaScript, null is not an object

// undefined

let salary;
console.log(salary) // undefined
console.log(typeof (salary)) // undefined

// boolean

let isSalaryCredited = true;
console.log(isSalaryCredited) // true
console.log(typeof (isSalaryCredited)) // boolean

// symbol

let y = Symbol("hello");       
console.log(y) // Symbol(hello)
console.log(y.description) // hello
console.log(typeof (y)) // symbol

// symbols are unique
// it is used to create hidden or private properties in objects
// it is usefull in large size applications.
// symbol is a primitive data type introduced in ES6.
//  It is used to create unique identifiers for objects.
// Each time you create a new Symbol, it is guaranteed to be unique, even if you use the same description.

const sym1 = Symbol("id");
const sym2 = sym1;
console.log(sym1 === sym2); // false - symbols are unique.

// reference datatype ->
// array->

let arr= [34,67,89,24,45,66,22,88,,45,98]
console.log(arr) 