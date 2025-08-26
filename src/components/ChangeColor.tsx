import { useState } from "react";

function ChangeColor (){
    const [color, setColor] = useState("black") 

    function handleClick(){
        setColor(prev => (prev === "black" ? "red" : "black"))
    }

    return(
        <>
            <p style={{color}}>Tieu de van ban</p>
            <button onClick={handleClick}>Thay doi mau</button>
        </>
    )
}

export default ChangeColor