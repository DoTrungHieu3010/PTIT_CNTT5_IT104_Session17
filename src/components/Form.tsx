import { useState } from "react";

function Form() {
  const [value, setValue] = useState('')

  function handleChange (e: React.ChangeEvent<HTMLInputElement>){
    setValue(e.target.value);
  }

  return (
    <>
      <input type="text" onChange={handleChange}/>
      <p>{value}</p>
    </>
  )
}

export default Form;
