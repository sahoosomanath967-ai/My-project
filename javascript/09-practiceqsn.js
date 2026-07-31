// we have given array of marksn of students. filter out of the marks of the student that scored more than 90.

let marks= [89,86,34,91,32,92,45]
let hmark= marks.filter((val)=>{
    return val  >= 90;
})
console.log(hmark)