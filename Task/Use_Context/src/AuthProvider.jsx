import React, { createContext, useState } from "react";
import LoginButton from "./Child";

export const AuthContext = createContext();
function AuthProvider() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    return (
        <AuthContext.Provider value={{ isLoggedIn, setIsLoggedIn }}>
        <LoginButton/>
        </AuthContext.Provider>
    );
}
export default AuthProvider;