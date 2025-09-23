import { useEffect, useRef, useState } from "react";

function UserRef(){
    const [inputValue, setInputValue] = useState("");
  const count = useRef(0);

  useEffect(() => {
    console.log('use effect')
    count.current = count.current + 1;
  });

  return (
    <>
      <p>Type in the input field:</p>
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />
      <h1>Render Count: {count.current}</h1>
    </>
  )
}

export default UserRef;