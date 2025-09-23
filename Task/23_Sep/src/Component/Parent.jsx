import { memo, useState } from "react";
import ChildTwo from "./ChildTwo ";
import ChildOne from "./ChildOne";

const Parent = () => {
  const [parent, setParent] = useState(0);
  const [child1, setChild1] = useState(0);
  const [child2, setChild2] = useState(0);

  const updateParent = () => {
    setParent(Math.floor(Math.random() * 100) + 1);
  };

  const updateChild1 = () => {
    setChild1(Math.floor(Math.random() * 100) + 1);
  };

  const updateChild2 = () => {
    setChild2(Math.floor(Math.random() * 100) + 1);
  };

  console.log("Parent rerendered");

  return (
    <>
      <p>Parent - {parent}</p>
      <button onClick={updateParent}>Update Parent</button>
      <ChildOne value={child1}  />
       <button onClick={updateChild1}>Update Child1</button>
      <ChildTwo value={child2}  />
       <button onClick={updateChild2}>Update Child2</button>
    </>
  );
};

export default Parent;