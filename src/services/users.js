import httpRequest from "../config/axios";

// LIST user in admin
export const getUsers = async (query) => {
  try {
    const res = await httpRequest.get("/account", { params: query });
    return res.data;
  } catch (error) {}
};

// client
export const login = async (data) => {
  try {
    const res = await httpRequest.post("/user/login", data);
    return res.data;
  } catch (error) {}
};

export const register = async (data) => {
  try {
    const res = await httpRequest.post("/user/register", data);
    return res.data;
  } catch (error) {}
};

export const searchPeopleToNewMessage = async (text) => {
  try {
    const res = await httpRequest.get(`/user/search-user?keyword=${text}`);
    return res.data;
  } catch (error) {}
};
