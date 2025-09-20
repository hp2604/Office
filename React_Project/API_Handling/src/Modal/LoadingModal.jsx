import { Backdrop, CircularProgress } from "@mui/material";
import React from "react";

function Loader({isLoading}){
    return(
    <>
      <Backdrop
        sx={(theme) => ({ color: "#fff", zIndex: theme.zIndex.tooltip + 1 })}
        open={isLoading}
      >
        <CircularProgress color="inherit" />
      </Backdrop>
    </>)
    ;
}

export default Loader;