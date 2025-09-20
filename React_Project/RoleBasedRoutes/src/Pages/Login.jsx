import { Visibility, VisibilityOff } from "@mui/icons-material";
import {
  Backdrop,
  Box,
  Button,
  Card,
  CardContent,
  CircularProgress,
  FormControl,
  IconButton,
  Input,
  InputAdornment,
  InputLabel,
  MenuItem,
  OutlinedInput,
  Select,
  TextField,
  Typography,
} from "@mui/material";
import React, { useContext, useState } from "react";
import { UserContext } from "../Context/UserContext";
import { useNavigate } from "react-router-dom";

function Login() {
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useContext(UserContext);
  const [showPassword, setShowPassword] = useState(false);
  const handleClickShowPassword = () => setShowPassword((show) => !show);
  const [user, setUser] = useState({
    name: "",
    password: "",
    role: "",
  });
  const [age, setAge] = useState("");
  const handleChange = (event, property) => {
    setUser({ ...user, [property]: event.target.value });
  };
  const handleLogin = () => {
    setIsLoading(true);
    login(user);
      // navigate(`/${user.role}/dashboard`);
      navigate('/home')
  
  };

  return (
    <>
      <Box
        component={"div"}
        sx={{ display: "flex", justifyContent: "center", m: 5 }}
      >
        <Card
          sx={{
            width: { lg: "50%" },
            boxShadow: " rgba(100, 100, 111, 0.2) 0px 7px 29px 0px ",
          }}
        >
          <CardContent>
            <Typography variant="h5" sx={{ textAlign: "center" }}>
              Login
            </Typography>
            <form>
              {/* Name */}
              <InputLabel
                htmlFor="standard-adornment-password"
                sx={{ color: "black", m: 1 }}
              >
                Name
              </InputLabel>
              <FormControl sx={{ m: 1 }} variant="outlined" fullWidth>
                <OutlinedInput
                  id="outlined-adornment-name"
                  aria-describedby="outlined-weight-helper-text"
                  sx={{ height: 50 }}
                  fullWidth
                  onChange={(e) => handleChange(e, "name")}
                  required
                />
              </FormControl>

              {/* Password */}
              <InputLabel
                htmlFor="standard-adornment-password"
                sx={{ color: "black", m: 1 }}
              >
                Password
              </InputLabel>
              <FormControl sx={{ m: 1 }} variant="outlined" fullWidth>
                <OutlinedInput
                  id="outlined-adornment-weight"
                  aria-describedby="outlined-weight-helper-text"
                  sx={{ height: 50 }}
                  fullWidth
                  type={showPassword ? "text" : "password"}
                  onClick={handleClickShowPassword}
                  onChange={(e) => handleChange(e, "password")}
                  endAdornment={
                    <InputAdornment position="end">
                      <IconButton
                        aria-label={
                          showPassword
                            ? "hide the password"
                            : "display the password"
                        }
                      >
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  }
                  required
                />
              </FormControl>
              <InputLabel
                htmlFor="standard-adornment-password"
                sx={{ color: "black", m: 1 }}
              >
                Role
              </InputLabel>
              <FormControl fullWidth>
                <Select
                  labelId="demo-simple-select-label"
                  id="demo-simple-select"
                  value={user.role}
                  onChange={(e) => handleChange(e, "role")}
                  sx={{ m: 1 }}
                  fullWidth
                  required
                >
                  <MenuItem value={"admin"}>Admin</MenuItem>
                  <MenuItem value={"seller"}>Seller</MenuItem>
                  <MenuItem value={"buyer"}>Buyer</MenuItem>
                </Select>
              </FormControl>
              <Box sx={{ display: "flex", justifyContent: "center", m: 1 }}>
                <Button
                  variant="contained"
                  sx={{ m: "auto" }}
                  onClick={(e) => handleLogin()}
                >
                  Login{" "}
                </Button>
              </Box>
            </form>
          </CardContent>
        </Card>
      </Box>

      
    </>
  );
}

export default Login;
