import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeMovie } from "../movieSlice";

export const MovieList = () => {
  //The key is here: state + reducer-name + array-name
  const movies = useSelector((state) => state.movies.arrMovies);
  const dispatch = useDispatch();

  const handleRemoveMovie = (id) => {
    dispatch( removeMovie(id) );
  };

  return (
    <div>
      {" "}
      <h1>Movie List</h1>
      {movies.map((movie) => (
        <div key={movie.id}>
          {" "}
          {movie.name}{" "}
          <button onClick={() => handleRemoveMovie(movie.id)}>
            {" "}
            Delete Movie
          </button>
        </div>
      ))}
    </div>
  );
};