import { Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from "@mui/material";
import Paper from "@mui/material/Paper";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import React, { useEffect, useState } from "react";
import ParentModal from "../Modal/ParentModal";
import axios from "axios";
import AddIcon from "@mui/icons-material/Add";

function Data(){
  const [rows,setRows]=useState([]);
  const[type,setType]=useState('');
  const[currentUser,setCurrentUser]=useState({
    name: "",
    Email: "",
    address: "",
    DOB: "",
  });
  const[open,setOpen]=useState(false);
  const [show,setShow]=useState(false);
  const getUser = async () => {
    const api =
      "https://67ea2e3434bcedd95f627f22.mockapi.io/users/UsersProfile";
    const response = await axios.get(api);
    setRows(response.data);
  };
  useEffect(() => {
    getUser();
  }, [open]);

    return(
    <>
    <Button variant="outlined" onClick={()=>{}}>
        <AddIcon />
        Add User
      </Button>
     <TableContainer component={Paper}>
        <Table sx={{ minWidth: 650 }} aria-label="simple table">
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Address</TableCell>
              <TableCell>DOB</TableCell>
              <TableCell>Action</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.map((row, index) => (
              <TableRow
                key={row.name}
                sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
              >
                <TableCell component="th" scope="row">
                  {row.name}
                </TableCell>
                <TableCell>{row.Email}</TableCell>
                <TableCell>{row.address}</TableCell>
                <TableCell>{row.DOB}</TableCell>
                <TableCell>
                  {" "}
                  <DeleteOutlineIcon
                    sx={{
                      "&:hover": {
                        backgroundColor: "red",
                        color: "white",
                        cursor: "pointer",
                      },
                    }}
                    onClick={() =>{setCurrentUser(rows[index]),setType('delete'), setOpen(true),setShow('yes')}}
                  />
                  <EditOutlinedIcon
                    sx={{
                      "&:hover": {
                        backgroundColor: "#757ce8",
                        color: "white",
                        cursor: "pointer",
                      },
                    }}
                    // onClick={() => handleEdit(row.id, index)}
                  />{" "}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    <ParentModal open={open} type={type} setOpen={setOpen} data={currentUser}/>
    

    </>
);
}
export default Data