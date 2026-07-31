// function counter(){
//     let count =0;

//     return function(){
//         count++;
//         console.log(count);
//     }
// }
// const increment = counter();

// increment()
// increment()
// increment()

// closure-> inner function rememberr count even after counter() is  finished/  done.

function great(name){
    return function(){
        console.log("hello" + name)
    }
}
const greatRakesh = great("Rakesh")

greatRakesh()
