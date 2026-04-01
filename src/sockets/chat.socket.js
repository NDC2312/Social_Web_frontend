import socket from "../config/socket";

// add friend
export const sendMessage = (data) => {
  // console.log("message", data);
  socket.emit("CLIENT_SEND_MESSAGE", data);
};

export const serverReturnMessage = (callback) => {
  socket.on("SERVER_RETURN_MESSAGE", (data) => callback(data));
};
