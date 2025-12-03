import React, { useState } from "react";

const Content = () => {
  const [name, setName] = useState("Earn");
  function handleNameChange() {
    const names = ["Earn", "Grow", "Give"];
    // eslint-disable-next-line react-hooks/purity
    const int = Math.floor(Math.random() * 3);
    setName(names[int]);
  }

  return (
    <div>
      <p>Let's {name} Money</p>
      <button onClick={handleNameChange}>Subscribe</button>
    </div>
  );
};

export default Content;
