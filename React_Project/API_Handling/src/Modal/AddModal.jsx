import { Dialog, DialogActions, DialogContent, TextField,Button } from "@mui/material";
import React from "react";

function AddModal({open,handleChange,isEdit,saveEdit,handleSubmit,addUser,data,handleClose}){
    return(
    <>
    <Dialog open={addUser} >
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
            onClick={e=>{handleClose()}}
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
    </>
    )
}

export default AddModal;