

import React, { useEffect, useState } from 'react';

const UseEffect = () => {
  const [val, setVal] = useState(0);
  const [posts, setPosts] = useState([]); // ✅ state to store fetched data
  const res = "https://jsonplaceholder.typicode.com/posts";

  useEffect(() => {
    async function fetchData() {
      try {
        const resource = await fetch(res);
        const data = await resource.json(); // ✅ add await here
        setPosts(data); // ✅ store fetched data in state
      } catch (error) {
        console.log(error);
      }
    }
    fetchData();
  }, []);

  const handleDec = () => {
    setVal(e => e - 1);
  };
  const handleRes = () => {
    setVal(0);
  };
  const handleInc = () => {
    setVal(c => c + 1);
  };

  return (
    <div>
      <section className="bg-blue-50 text-center p-4">
        <h1>UseEffect Hooks</h1>
        <h1 className="text-4xl text-blue-700">{val}</h1>
        <button
          className="mx-4 my-2 rounded text-white bg-red-400 px-4 py-2"
          onClick={handleDec}
        >
          Decrement
        </button>
        <button
          className="px-4 py-2 mx-4 my-2 rounded text-white bg-blue-500"
          onClick={handleRes}
        >
          Reset
        </button>
        <button
          className="px-4 py-2 mx-4 my-2 rounded text-white bg-green-600"
          onClick={handleInc}
        >
          Increment
        </button>
      </section>

      {/* ✅ Render fetched posts */}
      <section className="p-4">
        <h2 className="text-xl font-bold mb-4">Fetched Posts:</h2>
        {posts.length > 0 ? (
          <ul>
            {posts.slice(0, 10).map(post => (
              <li key={post.id} className="border p-2 mb-2 rounded">
                 <h2 className='font-semibold text-3xl text-pink-300 '>{post.id}</h2>
                <h3 className="font-semibold">{post.title}</h3>
                <p>{post.body}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p>Loading posts...</p>
        )}
      </section>
    </div>
  );
};

export default UseEffect;
