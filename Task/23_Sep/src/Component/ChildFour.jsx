import { memo, useMemo } from "react";

const ChildFour = memo(({ value,updatevalue}) => {
  console.log("Child 2 rerendered");

  return (
    <>
      <p>Child 2- {value}</p>
      
    </>
  );
});

export default ChildFour;