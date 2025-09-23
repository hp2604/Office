import { Visibility, VisibilityOff } from "@mui/icons-material";
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  FormControl,
  IconButton,
  InputAdornment,
  InputLabel,
  OutlinedInput,
  Typography,
  Link
} from "@mui/material";
import { useFormik } from "formik";
import { useState } from "react";
import { SignInSchema } from "../schemas";
import { signin } from "../service/AuthService";
import Loader from "../component/Loader";
import { useNavigate } from "react-router-dom";

const initialValue = {
  email: "",
  password: "",
};
export default function SingIn() {
  const navigate = useNavigate();
  const [showLoader, setShowLoader] = useState(false);
  const [alertStatus, setAlertStatus] = useState(false);
  const [alertType, setAlertType] = useState("");
  const [alertMessge, setAlertMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const { values, handleChange, handleSubmit, errors, touched } = useFormik({
    initialValues: initialValue,
    onSubmit: async (values) => {
      const code = await signin(values);

      setAlertStatus(true);
      if (code == 201) {
        setAlertType("success");
        setAlertMessage("Login SuccessFull");
        setShowLoader(true);
        setTimeout(() => {
          setShowLoader(false);
          navigate("/user/profile");
        }, 2000);
      } else {
        setAlertType("error");
        setAlertMessage("Something went wrong");
      }
    },
    validationSchema: SignInSchema,
  });
  const handleClickShowPassword = () => setShowPassword(!showPassword);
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
              Log In
            </Typography>
            {alertStatus && <Alert severity={alertType}>{alertMessge} </Alert>}
            <form>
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
                  Login
                </Button>
              </Box>
            </form>

            <Link href="/signup" underline="hover">
              {'Dont have any account ? Register here'}
            </Link>
          </CardContent>
        </Card>
      </Box>
      <Loader open={showLoader} setOpen={setShowLoader} />
    </>
  );
}
