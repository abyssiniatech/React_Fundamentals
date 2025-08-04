import React, { useState } from 'react'

const Index = () => {
  // useState hook[]
  const [val,setval]  = useState(0)
  const handle_dec= () =>{
    setval(c=>c+1)
  }
  const handle_res =() =>{
    setval(0)
  }
  const handle_inc =()=>{
    setval(c=>c+1)
  }
   
  return (
    <div>
          <section className='bg-teal-300 text-2xl text-center'>
              <h1>React Hook ={val} </h1>
              <button className='mx-4 my-2 rounded text-white bg-red-400 px-4 py-2' onClick={handle_dec}>Decrement</button>
              <button className=' px-4 py-2 mx-4 my-2 rounded text-white bg-blue-500' onClick={handle_res}>Reset</button>
              <button className=' px-4 py-2 mx-4 my-2 rounded text-white bg-green-600' onClick={handle_inc}>Increment</button>
          </section>
    </div>
  )
}

export default Index
