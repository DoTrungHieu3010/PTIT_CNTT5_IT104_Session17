import { useState } from "react";

function Toggle() {
  const [toggle, setToggle] = useState(true);

  function handleToggle () {
    setToggle((prev) => !prev);
  };

  return (
    <>
      <button onClick={handleToggle}>
        {toggle ? "An" : "Hien"}
      </button>

      {toggle && <h2>TIeu de van ban</h2>}
    </>
  );
}

export default Toggle;
