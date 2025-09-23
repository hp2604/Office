import { memo, useMemo } from "react";

const ChildThree = memo(({ value,updateValue }) => {
  console.log("Child 1 rerendered");

  return (
    <>
      <p>Child 1- {value}</p>
     
    </>
  );
});

export default ChildThree;