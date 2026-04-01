import { configureStore } from "@reduxjs/toolkit";
import themeReducer from "./themeSlice";
import userReducer from "./userSlice";
import friendsSlice from "./friendSlice";

const store = configureStore({
  reducer: {
    theme: themeReducer,
    user: userReducer,
    friends: friendsSlice,
  },
});

export default store;
