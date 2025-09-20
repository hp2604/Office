import React, { useState } from "react";
import { deleteUser } from "../service/api";
import Alert from "../Alert/Alert";
import Loader from "./LoadingModal";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
} from "@mui/material";

function ParentModal({ open, setOpen, data, type }) {
  const [isLoad, setIsLoad] = useState(false);
  const [isEdit,setIsEdit]=useState(false);

  // Delete User Function
  const removeUser = async () => {
    setIsLoad(true);
    const response = await deleteUser(data.id);
    if (response == 200) {
      Alert("success", "User Deleted");
    } else {
      Alert("error", "User not Deleted");
    }
    setIsLoad(false);
    setOpen(false);
  };

  //Delete Modal
  const renderDeleteModal = () => {
    return (
      <>
        <Dialog
          open={open}
          aria-labelledby="alert-dialog-title"
          aria-describedby="alert-dialog-description"
        >
          <DialogContent>
            <DialogContentText id="alert-dialog-description">
              Are you Sure ? You want delete User
            </DialogContentText>
          </DialogContent>
          <DialogActions>
            <Button onClick={(e) => setOpen(false)}>No</Button>
            <Button onClick={() => removeUser()}>Yes</Button>
          </DialogActions>
        </Dialog>
      </>
    );
  };

  //Add Modal
  const renderAddModal=()=>{
    return(
       <Dialog open={open} >
              <DialogContent>
                <form onSubmit={handleSubmit}>
                  {/* Name Input */}
                  <TextField
                    required
                    margin="dense"
                    id="name"
                    name="Name"
                    label="Name"
                    type="text"
                    fullWidth
                    variant="standard"
                    value={data.name}
                    onChange={(e) => handleChange(e, "name")}
                  />
      
                  {/* Email Input */}
                  <TextField
                    autoFocus
                    required
                    margin="dense"
                    id="name"
                    name="Email"
                    label="Email"
                    type="email"
                    fullWidth
                    variant="standard"
                    value={data.Email}
                    onChange={(e) => handleChange(e, "Email")}
                  />
      
                  {/* Address Input */}
                  <TextField
                    autoFocus
                    required
                    margin="dense"
                    id="name"
                    name="address"
                    label="Address"
                    type="text"
                    fullWidth
                    variant="standard"
                    value={data.address}
                    onChange={(e) => handleChange(e, "address")}
                  />
      
                  {/* Data Input */}
      
                  <TextField
                    autoFocus
                    required
                    margin="dense"
                    id="DOB"
                    name="DOB"
                    label="DOB"
                    type="date"
                    fullWidth
                    value={data.DOB}
                    onChange={(e) => handleChange(e, "DOB")}
                    placeholder=""
                    sx={{ backgroundColor: "white" }}
                  />
                </form>
              </DialogContent>
              <DialogActions>
                <Button
                  onClick={setOpen(false)}
                  sx={{ backgroundColor: "red", color: "white" }}
                >
                  Cancel
                </Button>
                <Button
                  onClick={(e) =>{isEdit?saveEdit():handleSubmit(e)} }
                  sx={{ backgroundColor: "green", color: "white" }}
                >
                  Add
                </Button>
              </DialogActions>
            </Dialog>

    );
  }

  // Handle Change Function
   const handleChange = (event, property) => {
    setData({ ...data, [property]: event.target.value });
  };

  const saveEdit=()=>{}


  switch (type) {
    case "delete":
      return (
        <>
          {isLoad && <Loader isLoading={isLoad} />}
          {renderDeleteModal()}
        </>
      );
      case 'add':
        return(
        <>
        {isLoad && <Loader isLoading={isLoad}/>}
        {}
        </>
      );
  }
}

export default ParentModal;
