//let URL = "https://jsonplaceholder.typicode.com/users"
function getUser(){
    fetch("https://jsonplaceholder.typicode.com/users")
    .then(response => response.json)  // convert response data to json
    .then(data=> {
        let list = document.getElementById("userList")
        list.innerHTML="";

        data.foreach(user=>{
            let li = document.createElement("li")
            li.textContent=user.name;
            list.appendChild(li);
        });
    })
    .catch(err=>{
        console.log("error",err)
    })
}
getUser()

// json-> javascript object notation