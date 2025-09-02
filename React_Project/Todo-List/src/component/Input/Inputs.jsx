import React, { useState } from "react";
import './Inputs.css';
import Task from "../Task/Task";
import { Trash,Pencil } from 'lucide-react';



function Inputs()
{
   const[taskArray,setTaskArray]=useState([]);
    const [recentTask,setRecentTask]=useState('');
    const[isEdit,setEdit]=useState(false);
    const[editIndex,setEditIndex]=useState('');
    const addTask=(e)=>{
        e.preventDefault();
        if(isEdit)
        {
            const temp=[...taskArray];
            temp[editIndex]=recentTask;
            setTaskArray(temp);
            setEdit(false);
        }
        else
        {
              if(recentTask!='')
            {
                setTaskArray([...taskArray,recentTask]);
            }   
           

        }
        setRecentTask('');
      
    }

    const removeTask=(index)=>{
        setTaskArray(taskArray.filter(cur=>cur!==taskArray[index]))
    }

    const edit=(index)=>{
      setEdit(true);
      setEditIndex(index);
      setRecentTask(taskArray[index]);
    }
    return(
       <>
        <form className="Input-Container" onSubmit={addTask}>
            <input type="text" className="TaskInput" value={recentTask} placeholder="Your task " onChange={e=>setRecentTask(e.target.value)}  required/>
            <button className="add-btn"  type="submit" > Add</button>
            <button className="clear-btn" type="reset">Clear</button>
        </form>
        
             {
            taskArray.map((task,index)=>(
              <div className="Task-Container" key={index}> 
               <h2>{task}</h2>
               <div className="icon">
               <Pencil onClick={e=>edit(index)} />
                <Trash  onClick={e=>removeTask(index)}/>
                </div>
               </div>
            ))
        }
        </>
    )      
    
};
export default Inputs;


