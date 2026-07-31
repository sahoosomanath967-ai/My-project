import React from 'react'
import { useEffect } from 'react'


const runsEveryRender = () => {
    const [count, setCount] = useState(0)

    useEffect(()=>{
        console.log("component render")
    })
  return (
    <div>
        <p> Current count : {count} </p>
        <button onClick={() => setCount(count = 1)}>
            Increament
        </button>
    </div>
  )
}
