import { getMovieDescription } from "../api";

const defaultImg =
  "https://ih1.redbubble.net/image.4905811447.8675/flat,750x,075,f-pad,750x1000,f8f8f8.jpg";

export default function Movie({
  movie,
  setError,
  setLoading,
  setMovieDetails,
  setRating,
  setHoverRating,
}) {
  async function getMovieDescriptionHandler() {
    setRating(0);
    setHoverRating(0);
    try {
      setError(null);
      setLoading(true);
      const data = await getMovieDescription(movie.imdbID);
      setLoading(false);
      setMovieDetails(data);
    } catch (error) {
      setError(error.message);
      setLoading(false);
    }
  }

  return (
    <li onClick={getMovieDescriptionHandler}>
      <img
        src={movie.Poster}
        alt={movie.Title}
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = defaultImg;
        }}
      />
      <h3>{movie.Title}</h3>
      <div>
        <p>
          <span>🗓</span>
          <span>{movie.Year}</span>
        </p>
      </div>
    </li>
  );
}

// ("https://m.media-amazon.com/images/M/MV5BZGJkZWY2Y2YtNzZjMS00ZGY1LTg1OTUtMWNiODk2NzVmYjYwXkEyXkFqcGdeQXVyNzg5OTk2OA@@._V1_SX300.jpg");
