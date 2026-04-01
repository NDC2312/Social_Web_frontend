import { createSlice } from "@reduxjs/toolkit";

const friendsSlice = createSlice({
  name: "friends",
  initialState: {
    acceptCount: 0,
    friendsRequest: [],
  },
  reducers: {
    updateAcceptFriendCount: (state, action) => {
      state.acceptCount = action.payload.lengthAcceptFriends;
    },
    addFriendRequest: (state, action) => {
      state.friendsRequest.push(action.payload.infoUserA);
    },
  },
});

export const { updateAcceptFriendCount, addFriendRequest } =
  friendsSlice.actions;
export default friendsSlice.reducer;
