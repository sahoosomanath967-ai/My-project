//1. for a given array with marrks of students -> [78,90,54,32,98,25,70].
//find the average of the student.


// let marks= [78,90,54,32,98,25,70]
// let sum =0
// for(let i of marks){
//     sum=sum+i
// }
// let avg= sum /marks.length
// console.log("sum of array is: " + sum)
// console.log("average of array is: " + avg)

//2. for a given array wth price of 5 items-> [ 789,234,321,453,571]
//all items have an offer of 10% off of them. change the array to store final price after applying offer.

// let item_price=[789,234,321,453,571]
// for(let i=0; i<item_price.length; i++){
//     item_price[i]= item_price[i] - (item_price[i] * 0.1)
// }
// console.log("Final prices after applying 10% off: " + item_price)   
// // or

// let items = [789,234,321,453,571]
// let i=0;
// for(let val of items)
// {
//     console.log(`value of index ${i} = ${val}`);
//     let offer = val /10;
//     items[i] = items[i] - offer;
//     console.log(`value after applying offer =${items[i]}`);
//     i++;

// }

//1. create a function using the"function" keyword that a string as an argument and return the number 
//of vowels in thet string.(TCS)

// function countVowels(str) {
  
//     let count = 0;
//     for(const char of str){
//         if ( char === 'a' || char === 'e' || char === 'i' || char === 'o' || char === 'u' ||
//              char === 'A' || char === 'E' || char === 'I' || char === 'O' || char === 'U') 
//              {
//             count++;
//         }
//     }
//    console.log("Number of vowels are: " + count)
// }
// countVowels("apple")


// type a function:

// function myFunction(){
//     console.log("today is a good day");
// }

// myFunction()

// type b function

// function myFunction(a,b){
//     console.log(a+b)
// }
// myFunction(2,3)
// myFunction(90,80)
// myFunction(9,3)

// for each loop-

//    let arr = [1,2,3,4,5]
// arr.forEach(function printVal(val){
//     console.log(val)
// })

// arr.forEach((val)=>{
//     console.log(val)
// })

// let arr1 =['goa','pune','mumbai']
// arr1.forEach((val)=>{
//     console.log(val)
// })

// example of a map function:- 
// let nums = [4 ,5 ,6 , 7,8]
// let newArr=nums.map((val)=>{
//     return val*val
// })
// console.log(nums)
// console.log(newArr)

// example of a filter method:

// print only even nummbers in the given array:

// let arr = [2,3,4,5,6,7,8,9]
// let evenArr= arr.filter((val)=>{
//     return val %2 ===0;
// })
// console.log(arr)
// console.log(evenArr)

// we have given array of marksn of students. filter out of the marks of the student that scored more than 90.

// let marks= [89,86,34,91,32,92,45]
// let hmark= marks.filter((val)=>{
//     return val  >= 90;
// })
// console.log(hmark)