import React, { useReducer } from 'react'

function reducer(state, action) {
    switch (action.type) {
        case 'increment':
            return { count: state.count + 1 }
        case 'decrement':
            return { count: state.count - 1 }
        case 'reset':
            return { count: 0 }
        default:
            return state
    }
}

const Counter = () => {
    const [state, dispatch] = useReducer(reducer, { count: 0 })

    return (
        <div>
            <h2>Count: {state.count}</h2>
            <button onClick={() => dispatch({ type: 'increment' })}>
                INCREAMENT
            </button>
            <button onClick={() => dispatch({ type: 'decrement' })}>
                DECREAMENT
            </button>
            <button onClick={() => dispatch({ type: 'reset' })}>
                RESET
            </button>
        </div>
    )
}

export default Counter