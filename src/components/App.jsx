import { useMemo, useState } from "react";
import Box from "./Box";
import Details from "./Details";
import Error from "./Error";
import ListMovies from "./ListMovies";
import Navbar from "./Navbar";
import { Oval } from "react-loader-spinner";
import Summary from "./Summary";
import ListWatched from "./ListWatched";

// https://www.omdbapi.com/?apikey=${KEY}&s=${query}
// const tempMovieData = [
//   {
//     imdbID: "tt1375666",
//     Title: "Inception",
//     Year: "2010",
//     Poster:
//       "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_SX300.jpg",
//   },
//   {
//     imdbID: "tt0133093",
//     Title: "The Matrix",
//     Year: "1999",
//     Poster:
//       "https://m.media-amazon.com/images/M/MV5BNzQzOTk3OTAtNDQ0Zi00ZTVkLWI0MTEtMDllZjNkYzNjNTc4L2ltYWdlXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_SX300.jpg",
//   },
//   {
//     imdbID: "tt6751668",
//     Title: "Parasite",
//     Year: "2019",
//     Poster:
//       "https://m.media-amazon.com/images/M/MV5BYWZjMjk3ZTItODQ2ZC00NTY5LWE0ZDYtZTI3MjcwN2Q5NTVkXkEyXkFqcGdeQXVyODk4OTc3MTY@._V1_SX300.jpg",
//   },
// ];

// const tempWatchedData = [
//   {
//     imdbID: "tt1375666",
//     Title: "Inception",
//     Year: "2010",
//     Poster:
//       "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_SX300.jpg",
//     runtime: 148,
//     imdbRating: 8.8,
//     userRating: 10,
//   },
//   {
//     imdbID: "tt0088763",
//     Title: "Back to the Future",
//     Year: "1985",
//     Poster:
//       "https://m.media-amazon.com/images/M/MV5BZmU0M2Y1OGUtZjIxNi00ZjBkLTg1MjgtOWIyNThiZWIwYjRiXkEyXkFqcGdeQXVyMTQxNzMzNDI@._V1_SX300.jpg",
//     runtime: 116,
//     imdbRating: 8.5,
//     userRating: 9,
//   },
// ];

function App() {
  const [errorMovies, setErrorMovies] = useState(null);
  const [errorMovieDetails, setErrorMovieDetails] = useState(null);
  const [numResults, setNumResults] = useState(0);
  const [movieDetails, setMovieDetails] = useState(null);
  const [movies, setMovies] = useState([]);
  const [loadingMovies, setLoadingMovies] = useState(false);
  const [loadingMovieDetails, setLoadingMovieDetails] = useState(false);
  const [listWatched, setListWatched] = useState([]);
  const [hoverRating, setHoverRating] = useState(0);
  const [rating, setRating] = useState(0);

  const ratingProps = useMemo(() => {
    return { hoverRating, setHoverRating, rating, setRating };
  }, [hoverRating, rating]);

  return (
    <>
      <Navbar
        setError={setErrorMovies}
        numResults={numResults}
        setNumResults={setNumResults}
        setMovies={setMovies}
        setLoading={setLoadingMovies}
      />
      <main className="main">
        <Box>
          {/* {isError ? <Error /> : null} */}
          {/* {isError && <Error />} */}
          {errorMovies && <Error msg={errorMovies} />}
          <Oval
            visible={loadingMovies}
            height="30"
            width="30"
            color="#fff"
            secondaryColor="#fff"
            ariaLabel="oval-loading"
            wrapperClass="spinner-wrapper"
          />
          <ListMovies
            movies={movies}
            setError={setErrorMovieDetails}
            setLoading={setLoadingMovieDetails}
            setMovieDetails={setMovieDetails}
            setRating={setRating}
            setHoverRating={setHoverRating}
          />
        </Box>
        <Box>
          {errorMovieDetails && <Error msg={errorMovieDetails} />}
          <Oval
            visible={loadingMovieDetails}
            height="30"
            width="30"
            color="#fff"
            secondaryColor="#fff"
            ariaLabel="oval-loading"
            wrapperClass="spinner-wrapper"
          />
          {movieDetails ? (
            <Details
              movieDetails={movieDetails}
              setMovieDetails={setMovieDetails}
              setListWatched={setListWatched}
              listWatched={listWatched}
              ratingProps={ratingProps}
            />
          ) : (
            <>
              <Summary listWatched={listWatched} />
              <ListWatched
                listWatched={listWatched}
                setListWatched={setListWatched}
              />
            </>
          )}
        </Box>
      </main>
    </>
  );
}

export default App;
