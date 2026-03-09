import React from "react";

const ChildComponent = React.memo(({ name }) => {

  console.log("Child Component Rendered");

  return (
    <div>
      <h2>Child Name: {name}</h2>
    </div>
  );
});

export default ChildComponent;