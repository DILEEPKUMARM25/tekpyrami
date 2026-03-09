import React, { useState } from "react";
import ChildComponent from "./ChildComponent ";


function ReactMemo() {

  const [count, setCount] = useState(0);
  const [name, setName] = useState("Dileep");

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

      <ChildComponent name={name} />

    </div>
  );
}

export default ReactMemo;