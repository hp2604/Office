import { memo, useMemo } from "react";

const ChildOne = memo(({ value }) => {
  console.log("Child 1 rerendered");

  return (
    <>
      <p>Child 1- {value}</p>
     
    </>
  );
});

export default ChildOne;