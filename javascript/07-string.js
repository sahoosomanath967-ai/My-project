// let str ="java string"
// console.log(str) //java string
// console.log(str.length) //11
// console.log(str[0]) //j
// console.log(str[3]) //a
// console.log(str[4]) //

//  string literals & interpolation ->

// let obj ={
// item: "sidharth",
// price: 1000
// }
// let object = `the cost of the ${obj.item} is ${obj.price}`
// console.log(object) 

// another direct example of string interpolation ->

// let item="mobile"
// let price=1000
// let string = `the cost of the ${item} is ${price}`
// console.log(string)

// let str = "javascript string"
// console.log(str) // javascript string

// let str1 = "java\nscript"
// console.log(str1) // java in another line script

// method of string

// let str ="webbocket"
// nit= str.toUpperCase()
// console.log(str) //WEBBOCKET
// console.log(nit)

// note -> string cannot be canged their original character so that
// why we will take another variable to do this.

//trim

// let str= "   today    is a good    day   " 
// console.log(str.replaceAll(" ", ""))   
// console.log(str.trim()) //today is a good day

// concatination

// let str1 = "web"
// let str2 = "development"
// let str3 = str1.concat(str2)
// console.log(str3)

// let str1 = "web "
// let str2 = "development "
// let str3 = "practice "
// console.log(str1  + str2 + str3)

// slice->

// let str = "web development"
// console.log(str.slice(2,4)) // b and whitespace
// console.log(str.slice(4,7)) // d e v
// console.log(str.slice(2,11)) // b develop

// replace & replaceall

// let str = "today is a good day and we read js in this day"
// console.log(str.replace("day", "time")) // totime is a good day and we read js in this day
// console.log(str.replaceAll("day", "time")) // totime is a good time and we read js in this time


// charAt->

let str= "web development"
console.log(str.charAt(2)) // b
console.log(str.charAt(3)) // whitespace
console.log(str.charAt(8)) // e
