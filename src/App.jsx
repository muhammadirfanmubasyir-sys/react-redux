import "./App.css";
import { MovieInput } from "./components/MovieInput";
import { MovieList } from "./components/MovieList";
import { SearchPosts } from "./components/SearchPosts";

function App() {
  return (
    <>
      <MovieInput />
      <MovieList />
      <br /> <p>Search Posts by Elasticsearch</p><br />
      <SearchPosts />
    </>
  );
}

export default App;
