import React, { useState } from "react";

const Table = () => {
  const [user,setUser] =useState( [
    { id: 3, name: "harsh", role: "dev" },
    { id: 1, name: "abhi", role: "dev1" },
    { id: 2, name: "zoya", role: "dev2" },
  ]);

  const handleSortId=()=>{
    console.log('harsh')
    const sorting=[...user].sort((a,b)=>a.id-b.id);
    console.log(sorting);
    setUser(sorting);
  }

  return (
    <>
      <table>
        <thead>
          <tr style={{cursor:'pointer'}}>
            <th onClick={()=>handleSortId()}>ID</th>
            <th>Name</th>
            <th>Role</th>
          </tr>
        </thead>
        <tbody>
             {
            user.map((curr)=>(
                <tr key={curr.id}>
                    <td>
                        {curr.id}
                    </td>
                    <td>
                        {curr.name}
                    </td>
                    <td>
                        {curr.role}
                    </td>
                </tr>
                
            ))
        }
        </tbody>

       
      </table>
    </>
  );
};

export default Table;
