import React, { createContext } from 'react';
import UseContext1 from '../UseContext1';

export  const userContext = createContext();

const UseContexts = () => {
    const name = "surafel";

  return (
    <div>
      
      <userContext.Provider value={name}>
        <UseContext1 />
      </userContext.Provider>
    </div>
  );
};

export default UseContexts;
