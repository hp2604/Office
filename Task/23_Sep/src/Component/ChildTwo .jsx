import { memo, useMemo } from "react";

const ChildTwo = memo(({ value}) => {
  console.log("Child 2 rerendered");

  return (
    <>
      <p>Child 2- {value}</p>
      
    </>
  );
});

export default ChildTwo;