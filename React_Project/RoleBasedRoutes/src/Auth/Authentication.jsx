import React, { useContext } from "react";
import { UserContext } from "../Context/UserContext";
import { getCookie } from "../utils/CookieHandler";

export function Auth(allowedRole) {
  try {

    let cookie = JSON.parse(getCookie());
    if (cookie != "" && allowedRole.includes(cookie.role)) {
      return true;
    }
  } catch (error) {
    console.log(error);
    return false;
  }
}
