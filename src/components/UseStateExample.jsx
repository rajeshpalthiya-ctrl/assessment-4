import React, { useState } from "react";

function UseStateExample() {
  const [name, setName] = useState("Mani");

  return (
    <div>
      <h2>Name: {name}</h2>
      <button onClick={() => setName("Ayush")}>Change Name</button>
    </div>
  );
}

export default UseStateExample;