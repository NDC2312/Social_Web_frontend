import { io } from "socket.io-client";
import Cookies from "js-cookie";

const tokenUser = Cookies.get("tokenUser");
// console.log("tokenUser", tokenUser);

const socket = io("http://localhost:5000", {
  withCredentials: true,
  auth: {
    tokenUser: tokenUser,
  },
});

export default socket;
