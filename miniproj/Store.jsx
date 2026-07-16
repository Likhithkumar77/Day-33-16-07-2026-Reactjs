import { configureStore } from "@reduxjs/toolkit";
import studentReducer from "../miniproj/StudentSlice";

export const store = configureStore({
  reducer: {
    students: studentReducer,
  },
});