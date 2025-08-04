import React, { useRef, useState } from 'react';

const Useref = () => {
  const CountRef = useRef(0); // ✅ Initialize only once
  const handlnput=useRef();
  const [, forceUpdate] = useState(0); // ✅ Force re-render when needed

  const handleIncrement = () => {
  handlnput.current.focus();
    CountRef.current = CountRef.current + 1;
    forceUpdate(prev => prev + 1); // ✅ Trigger re-render
  };

  return (
    <div>
      <input className='px-4 py-2 rounded pl-2' type="text" placeholder='name'  ref={handlnput}/>
      <p className='text-red-700 text-5xl text-center'>{CountRef.current}</p>
      <button
        className='bg-teal-400 text-white px-4 py-2 rounded mt-2'
        onClick={handleIncrement}
      >
        Increment
      </button>
    </div>
  );
};

export default Useref;
