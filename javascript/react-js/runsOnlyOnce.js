import React from 'react'

const runsOnlyOnce = () => {
    useEffect(()=>{
        fetch("https://jsonplaceholder.typicode.com/users")
        .then((res) => res.json())
        .then((data)=> console.log(data))

    }, []);
  return (
    <div>
        <h1> user</h1>
        <h2> count: {count}</h2>
    </div>
  )
}

export default runsOnlyOnce