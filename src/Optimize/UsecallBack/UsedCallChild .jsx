import React from "react";

const UsedCallChild = React.memo(({ name, onClick }) => {

  console.log("UsedCallChild Rendered");

  return (
    <div>
      <h2>Child Name: {name}</h2>
      <button onClick={onClick}>Child Button</button>
    </div>
  );
});

export default UsedCallChild;