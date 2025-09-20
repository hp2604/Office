import axios from "axios";

const api = "https://67ea2e3434bcedd95f627f22.mockapi.io/users/UsersProfile";

//get USer
export const getUser = async () => {
  const response = await axios.get(api);
  return response.data;
};
//Create User
export const createUser = async (data) => {
  const response = await axios.post(api, data);
  return response.status;
};

// Update User
export const updateUser = async (id, newUser) => {
  console.log(id);
  const response = await axios.put(api + `/${id}`, newUser);
  return response.status;
};

// Delete User
export const deleteUser = async (id) => {
  try{
      const response = await axios.delete(api + `/${id}`);
      return response.status;

  }
  catch(error)
  {
    return 404;
  }

  
};
