// function takes another function as an argument.

// function great(name) {
//     return "hello " + name;
// }

// function processUserInput(callback) {
//     const name = "ravi";
//     console.log(callback(name));
// }

// processUserInput(great);

// note:
// processUserInput takes great as a parameter.
// it calls great(name).

// function returning anoter function (closure + HOF)->>>.

// function multiplier(factor){
//     return function(num){
//         return num * factor
//     }
// }
// const double = multiplier(2)
// console.log(double(5))

// note: multiplier return a function , return function remember "factor"
// this is both a closure + HOF
// here multiplier is a higher order function bcz it returns another function inside it.

// real world example: (build-in-function)

const num= [1,2,3,4]
const square = num.map(function(num){
    return num * num ;
})
console.log(square)