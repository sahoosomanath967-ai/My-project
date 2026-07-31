import React, { useState, useCallback } from 'react'

const Counter = () => {
    const [count, setCount] = useState(0);

    // const handleClick = useCallback(()=>{
    //     console.log("button clicked..")
    // }, [])

    const handleClick =()=>{
        console.log("button was clicked")
    }
  return (
    <div>
        <button onClick = {handleClick}>Click me</button>
        <button onClick ={() => setCount(count+1)}>increase {count} </button>
    </div>
  )
}

export default Counter