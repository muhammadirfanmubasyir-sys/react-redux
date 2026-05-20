import { useState } from "react";
import { addMovie } from "../movieSlice";
import { useDispatch } from "react-redux";

export const MovieInput = () => {
  const [newMovieName, setNewMovieName] = useState("");

  const dispatch = useDispatch();

  const handleAddMovie = () => {
    if (newMovieName) {
      dispatch( addMovie(newMovieName) );
      setNewMovieName("");
    }
  };

  return (
    <>
      <input onChange={ (e) => setNewMovieName(e.target.value) } value={ newMovieName } />
      <button onClick={ handleAddMovie }> Add Movie</button>
    </>
  );
};
