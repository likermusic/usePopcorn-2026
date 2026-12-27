import { memo } from "react";
import Movie from "./Movie";

function ListMovies({
  movies,
  setError,
  setLoading,
  setMovieDetails,
  setRating,
  setHoverRating,
}) {
  console.log("ListMovies");
  return (
    <ul className="list list-movies">
      {movies.map((movie) => (
        <Movie
          key={movie.imdbID}
          movie={movie}
          setError={setError}
          setLoading={setLoading}
          setMovieDetails={setMovieDetails}
          setRating={setRating}
          setHoverRating={setHoverRating}
        />
      ))}
    </ul>
  );
}

export default memo(ListMovies);
