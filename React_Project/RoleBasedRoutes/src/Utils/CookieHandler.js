import Cookies from "js-cookie";


// Set Cookie
export const setCookie = (data) => {
  Cookies.set("details", JSON.stringify(data), {  secure: true });
  return 200;
};

// Get Cookie
export const getCookie = () => {
  return Cookies.get("details") ?? {}
};

// Delete Cookie
export const removeCookie = () => {
  Cookies.remove("details");
};
