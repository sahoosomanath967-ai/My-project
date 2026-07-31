import React from 'react'
import { useEffect, useState, } from 'react'
import axios from "axios"

const AxiosExample = () => {
    const [user, setUser]= useState([]);

    // return data using axios

    useEffect(()=>{
        axios.get("https://jsonplaceholder.typicode.com/users")
        .then((response)=>{
            setUser(response.data)
        })
        .catch((error)=>{
            console.error("Error fetching data",error)
        })
    },[])
  return (
    <div style={{textAlign:"center"}}>
        <h1>User List</h1>
       {user.map((user) => (
    <div key={user.id}>
        <h3>{user.name}</h3>
        <p>{user.email}</p>
    </div>
))}
    </div>
  )
}

export default AxiosExample