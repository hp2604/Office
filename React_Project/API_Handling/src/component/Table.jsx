import React, { useEffect, useState } from "react";
import axios from "axios";
import { createUser, deleteUser, updateUser } from "../service/api";
import {Button} from "@mui/material";
import Swal from "sweetalert2";
import AddIcon from "@mui/icons-material/Add";
import AddModal from "../Modal/AddModal";
import Data from "./Data";
import Loader from "../Modal/LoadingModal";

export default function BasicTable() {
  const [open, setOpen] = useState(false);
  const [rows, setRows] = useState([]);
  const [id, setId] = useState(0);
  const [addUser, setAddUser] = useState(false);
  const [data, setData] = useState({
    name: "",
    Email: "",
    address: "",
    DOB: "",
  });

  const [isEdit, setEdit] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const getUser = async () => {
    const api =
      "https://67ea2e3434bcedd95f627f22.mockapi.io/users/UsersProfile";
    const response = await axios.get(api);
    setRows(response.data);
  };
  useEffect(() => {
    getUser();
  }, []);

  const deleteUsers = async (Deleteid) => {
    setOpen(true);
    setId(Deleteid);
  };

  const deleteConfirm = async () => {
    setIsLoading(true);
    const response = await deleteUser(id);
    if (response == 200) {
      setIsLoading(false);
      Swal.fire({
        title: "User Deleted!",
        icon: "success",
        draggable: true,
      });
      setOpen(false);
      getUser();
    } else {
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Something went wrong!",
      });
    }
  };
  //Function to show Add User Form
  const showForm = () => {
    setAddUser(!addUser);
  };
  const handleClose = () => {
    setAddUser(false);
    setData({
      name: "",
      Email: "",
      address: "",
      DOB: "",
    });
  };
  //Function For Handle Changes
  const handleChange = (event, property) => {
    setData({ ...data, [property]: event.target.value });
  };

  //Function for submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    setIsLoading(true);
    const response = await createUser(data);
    if (response == 201) {
      setIsLoading(false);
      Swal.fire({
        title: "User created",
        icon: "success",
        draggable: true,
      });
      setAddUser(false);
      getUser();
    } else {
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Something went wrong!",
      });
    }
  };

  const handleEdit = async (val, ind) => {
    setEdit(true);
    console.log(val);
    setId(val);
    setAddUser(true);
    setData(rows[ind]);
  };
  const saveEdit = async () => {
    setEdit(false);
    setIsLoading(true);
    const response = await updateUser(id, data);

    if (response == 200) {
      setIsLoading(false);
      Swal.fire({
        title: "User Updated",
        icon: "success",
        draggable: true,
      });

      setAddUser(false);
    } else {
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Something went wrong!",
      });
    }
    getUser();
    setData({
      name: "",
      Email: "",
      address: "",
      DOB: "",
    });
  };
  return (
    <>
      <Button variant="outlined" onClick={()=>{set}}>
        <AddIcon />
        Add User
      </Button>
      <Data  />
      {/* <DeleteModal
        open={open}
        setOpen={setOpen}
        deleteConfirm={deleteConfirm}
      /> */}
      <AddModal
        open={open}
        handleChange={handleChange}
        handleSubmit={handleSubmit}
        isEdit={isEdit}
        saveEdit={saveEdit}
        addUser={addUser}
        data={data}
        handleClose={handleClose}
      />
      <Loader isLoading={isLoading}/>
    </>
  );
}
