import { useState } from "react";

function DisplayName () {
  const [name, setName] = useState("Do Trung Hieu");

  return (
    <>
      <h2>Ho va ten: {name}</h2>
    </>
  );
};

export default DisplayName;
