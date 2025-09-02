import React from "react";
import Header from "../Header/Header";
import './List.css'
import Inputs from "../Input/Inputs";
import Task from "../Task/Task";
function List(){
    return(
    <div className="List-Container" >
        <div className="List-Heading">
            <Header/>
        </div>

        <div className="Input-Section">
            <Inputs/>
        </div>
        
    </div>
    );
}
export default List;