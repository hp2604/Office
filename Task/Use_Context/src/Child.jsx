import React, { useContext, useState } from "react";
import { AuthContext } from "./AuthProvider";
import PersonIcon from '@mui/icons-material/Person';

function LoginButton() {
    const { isLoggedIn, setIsLoggedIn } = useContext(AuthContext);
    return (
        <button onClick={() => setIsLoggedIn(!isLoggedIn)}>
            {isLoggedIn ? <PersonIcon/>: 'Login'}
        </button>
    );
}
export default LoginButton ;