import React, { useContext } from 'react';
import { userContext } from './Components/UseContexts';

const UseContext1 = () => {
  const user = useContext(userContext);

  return (
    <div>
      <p>My name is {user}</p>
    </div>
  );
};

export default UseContext1;
