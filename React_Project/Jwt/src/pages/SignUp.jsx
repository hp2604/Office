import { Visibility, VisibilityOff } from "@mui/icons-material";
import {
  Alert,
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
import { useFormik } from "formik";
import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { SignUpschema } from "../schemas";
import { signup } from "../service/AuthService";
import Loader from "../component/Loader";
import Swal from "sweetalert2";

// Inital Values of Data
const initialValue = {
  name: "",
  email: "",
  password: "",
  avatar: "https://picsum.photos/800",
};

function SignUp() {
  //State of show Password
  const [showPassword, setShowPassword] = useState(false);

  // Navigate
  const navigate = useNavigate();
  //State of Loader
  const [isLoading, setIsLoading] = useState(false);

  //Function to handle state show Password
  const handleClickShowPassword = () => setShowPassword(!showPassword);

  // Formik Fields
  const { values, handleChange, handleSubmit, errors, touched } = useFormik({
    initialValues: initialValue,
    validationSchema: SignUpschema,
    onSubmit: async (values) => {
      setIsLoading(true);
      const code = await signup(values);
      setIsLoading(false);
      if (code == 201) {
        Swal.fire({
          icon: "success",
          title: "Account Created ",
        });
        navigate("/");
      }
    },
  });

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
              Create an Account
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
                  name="name"
                  value={values.name}
                  onChange={handleChange}
                />
              </FormControl>
              {errors.name && touched.name && (
                <Alert severity="error">{errors.name}</Alert>
              )}
              <InputLabel
                htmlFor="standard-adornment-email"
                sx={{ color: "black", m: 1 }}
              >
                Email
              </InputLabel>
              <FormControl sx={{ m: 1 }} variant="outlined" fullWidth>
                <OutlinedInput
                  id="outlined-adornment-weight"
                  aria-describedby="outlined-weight-helper-text"
                  sx={{ height: 50 }}
                  fullWidth
                  name="email"
                  value={values.email}
                  onChange={handleChange}
                />
              </FormControl>
              {errors.email && touched.email && (
                <Alert severity="error">{errors.email}</Alert>
              )}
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
                  name="password"
                  value={values.password}
                  onChange={handleChange}
                  endAdornment={
                    <InputAdornment position="end">
                      <IconButton
                        aria-label={
                          showPassword
                            ? "hide the password"
                            : "display the password"
                        }
                        onClick={handleClickShowPassword}
                      >
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  }
                />
              </FormControl>
              {errors.password && touched.password && (
                <Alert severity="error">{errors.password}</Alert>
              )}
              <Box sx={{ display: "flex", justifyContent: "center", m: 1 }}>
                <Button
                  variant="contained"
                  sx={{ m: "auto" }}
                  onClick={handleSubmit}
                >
                  Sign Up{" "}
                </Button>
              </Box>
            </form>
          </CardContent>
        </Card>
      </Box>
      <Loader open={isLoading} setOpen={setIsLoading} />
    </>
  );
}

export default SignUp;
