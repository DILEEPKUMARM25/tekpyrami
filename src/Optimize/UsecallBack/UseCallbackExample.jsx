import React, { useState, useCallback } from "react";
import UsedCallChild from "./UsedCallChild ";

function UseCallbackExample() {

  const [count, setCount] = useState(0);
  const [name, setName] = useState("Dileep");

  const handleClick = useCallback(() => {
    console.log("Child Button Clicked");
  }, [name]);

  return (
    <div>

      <h1>Parent Component</h1>

      <h2>Count: {count}</h2>
      <button onClick={() => setCount(count + 1)}>
        Increase Count
      </button>

      <br /><br />

      <button onClick={() => setName("Kumar")}>
        Change Name
      </button>

      <UsedCallChild name={name} onClick={handleClick} />

    </div>
  );
}

export default UseCallbackExample;