import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  arrMovies: [
    { id: 1, name: "Interstellar" },
    { id: 2, name: "Harry Potter" },
  ],
};

const movieSlice = createSlice({
  name: "movies",
  
  initialState,

  reducers: {
    addMovie: (state, action) => {
      const newMovie = {
        id: state.arrMovies.length > 0 ? 
              state.arrMovies[state.arrMovies.length - 1].id + 1 : 1,

        name: action.payload,
      };

      state.arrMovies.push(newMovie);
    },

    removeMovie: (state, action) => {
      state.arrMovies = state.arrMovies.filter(
        (movie) => movie.id !== action.payload
      );
    },
  },
});

export const { addMovie, removeMovie } = movieSlice.actions;
export default movieSlice.reducer;
