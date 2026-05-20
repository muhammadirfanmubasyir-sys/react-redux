import { configureStore } from "@reduxjs/toolkit";
import movieReducerBatman from "./movieSlice";

export const store = configureStore({
  reducer: {
    movies: movieReducerBatman,
  },
});
 