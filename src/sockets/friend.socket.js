import socket from "../config/socket";

// add friend
export const addFriend = (userId) => {
  socket.emit("CLIENT_ADD_FRIEND", userId);
};

// cancel friend
export const cancelFriend = (userId) => {
  socket.emit("CLIENT_CANCEL_FRIEND", userId);
};

// refuse friend
export const refuseFriend = (userId) => {
  socket.emit("CLIENT_REFUSE_FRIEND", userId);
};

// accept friend
export const acceptFriend = (userId) => {
  socket.emit("CLIENT_ACCEPT_FRIEND", userId);
};

// listen event from server
export const listenFriendEvent = (handlers) => {
  socket.on("SERVER_RETURN_LENGTH_ACCEPT_FRIENDS", handlers.onLengthChange);
  socket.on("SERVER_RETURN_INFO_ACCEPT_FRIENDS", handlers.onInfoChange);
};
