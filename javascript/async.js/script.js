//Asynchronous program ->

// console.log("one")
// console.log("two")
// setTimeout(()=>{
//     console.log("hello")
// },1000) //1000ms = 1s
// console.log("three")
// console.log("four")

//--------------------------------------------------------------------------------------------------------------

//callback function example :-

// function sum(a,b){
//     console.log(a+b)      //normal function
// }

// function calc(a,b,sumCallback){      //main / callback function
//     sumCallback(a,b)
// }
// //sumCallback -> a function passed as an argument. inside calc is call the callback function
// calc(1,3,sum)  //function passed as an argument - {sum}

//---------------------------------------------------------------------------------------------------------------

// function great(name){
//     console.log("hello"+name)
// }

// //great() is a normal function take name & print the greetings

// function user(name,callback){
//     callback(name)
// }
// user("rakesh",great)

//---------------------------------------------------------------------------------------------------------------

// callback hell problem

// function getData(dataID,getNextData){
//     setTimeout(() => {
//         console.log("data",dataID)
//         if(getNextData){
//             getNextData()
//         }
//     },4000); //4000ms = 4s
// }

// //callback hell problem ->

// console.log ("getting data-1......")
// getData(1, () =>{
//     console.log("getting data-2.....")
//     getData(2, () => {
//         console.log("getting data-3.....")
//         getData(3, () =>{
//             console.log("geting data-4.....")
//             getData(4, () =>{
//                 console.log("getting data-5......")
//                 getData(5)
//             })
//         })
//     })
// })

//  promise example......................->
// let promise = new Promise((resolve, reject) => {
//     setTimeout(() => {
//         console.log("its my promise")
//         resolve("success")
//         reject("john banega don")
//     }, 6000)
// })
// solution of call back helll by using promise----------->>>

// function getData(dataId) {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             console.log("data", dataId)
//             resolve("success")
//             // reject(error)
//         }, 5000)
//     })
// }
// getData(1)
//     .then(() => {
//         return getData(2)
//             .then(() => {
//                 return getData(3)
//                     .then(() => {
//                         return getData(4)
//                             .then(() => {
//                                 return getData(5)
//                             })
//                     })
//             })
//     })

// example of .then & .catch methods ->>>>>>>>>>.





// async & await->>>>>>>>>>>>

// function API(){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             console.log("weather app")
//             resolve("success")
//             //reject("error")
//         }, 6000)
//     })
//     async function getWhetherData(){
//         await API
//     }
// }

// solution of call back hell using async and await--->>>>>>>>>

function getData(dataID){
    return new Promise((resolve,reject)=>{
    setTimeout(() => {
        console.log("data",dataID)
        resolve("success")
        reject("error")
    },5000);
    })
}

