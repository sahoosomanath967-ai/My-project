// array ->

// let arr = [23, 34, 35 ,87, 29 ,89, 22, 44, 99]
// console.log(arr) // [23, 34, 35, 87, 29, 89, 22, 44, 99]
// console.log(arr.length) //9
// console.log(arr[0]) //23
// console.log(arr[3]) //87
// console.log(arr[8]) //99

// loop over an array->
// let heros= ["ironman", "spiderman","shakti sir", "thor", "hulk", "captain america"]
// for (let i=0; i<heros.length; i++)
// {
//     console.log(heros[i])
// }

//or,

// let heros= ["ironman", "spiderman","shakti sir", "thor", "hulk", "captain america"]
// for (let i of heros)
// {
//     console.log(i)
// }

// array methods ->

// let foodItems = ["pizza", "burger", "pasta", "biryani", "chicken", "mutton"]
// console.log(foodItems)
// foodItems.push("icecream") 
// console.log(foodItems)
// foodItems.pop()
// console.log(foodItems)
// foodItems.unshift("poha")
// console.log(foodItems)
// foodItems.shift()
// console.log(foodItems)

// toString ->

// let marks=[23, 34, 45, 56, 67, 78, 89]
// console.log(marks) // [23, 34, 45, 56, 67, 78, 89]
// let mark=marks.toString()
// console.log(mark) // 23,34,45,56,67,78,89

// concat ->

// let food = ["pizza", "burger", "pasta", "biryani", "chicken", "mutton"]
// let drink = ["coke", "pepsi", "sprite", "fanta"]
// let vegetables = ["carrot", "beans", "cabbage", "cauliflower"]  
// let res= food.concat(drink)
// console.log(res)
// let res1 = food+drink+vegetables
// console.log(res1)

// slice ->
//  let arr = [23, 34, 45, 56, 67, 78, 89]
//  console.log(arr.slice(2, 5)) // [45, 56, 67]
//  console.log(arr.slice(0,6)) // [23, 34, 45, 56, 67, 78]
//  console.log(arr.slice(-3)) // [67, 78, 89]
//  console.log(arr.slice(-5, -2)) // [45, 56, 67] 
//  console.log(arr.slice(4,-2)) // []  

 // splice ->

//  let month = ["jan", "march", "april", "june"]
//  console.log(month)
//  month.splice(1,0,"feb")
//  console.log(month)
//   month.splice(4,0,"may")
//   console.log(month)
//   month.splice(2,3)
//     console.log(month)