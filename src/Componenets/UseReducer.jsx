import React, { useReducer } from 'react'
const intialState =0
const  reducer = (state , action) => {
    switch (action.type) {
        case 'DECREMENT':
            return state-1
         case 'RESET':
            return 0;
        case 'INCREMENT':
            return state+1
        default:
            return state
    }
}
const UseReducerLab = () => {
// useReducer hook
 const [state,dispatch] = useReducer(reducer,intialState)
  return (
    <div className='bg-teal-50 text-center'>
         <p className='text-center text-3xl'>{state}</p>
          <button onClick={()=>dispatch({type:"DECREMENT"})} className='rounded px-4 py-2 m-2 text-center text-2xl bg-teal-300 text-white'>Decrement</button>
          <button onClick={()=>dispatch({type:"RESET"})} className='rounded px-4 py-2 m-2 text-center text-2xl bg-teal-300 text-white'>Reset</button>
          <button onClick={()=>dispatch({type:"INCREMENT"})} className='rounded px-4 py-2 m-2 text-center text-2xl bg-teal-300 text-white'>Increment</button>
    </div>
  )
}

export default UseReducerLab
