import { memo, useCallback, useState } from "react";

import ChildFour from "./ChildFour";
import ChildThree from "./ChildThree";

const ParentTwo = () => {
  const [parent, setParent] = useState(0);
  const [child1, setChild1] = useState(0);
  const [child2, setChild2] = useState(0);

  const updateParent = () => {
    setParent(Math.floor(Math.random() * 100) + 1);
  };

  const updateChild1 = useCallback(() => {
    setChild1(Math.floor(Math.random() * 100) + 1);
  },[child1]);

  const updateChild2 = useCallback(() => {
    setChild2(Math.floor(Math.random() * 100) + 1);
  },[child2]);

  console.log("Parent rerendered");

  return (
    <>
      <p>Parent - {parent}</p>
      <button onClick={updateParent}>Update Parent</button>
      <ChildThree value={child1} updateValue={updateChild1}  />
       <button onClick={updateChild1}>Update Child1</button>
      <ChildFour value={child2} updatevalue={updateChild2}  />
       <button onClick={updateChild2}>Update Child2</button>
    </>
  );
};

export default ParentTwo;