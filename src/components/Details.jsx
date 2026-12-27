import MovieDetailsHeader from "./MoviesDetailsHeader";
import Rating from "./Rating";
import DetailsOverview from "./DetailsOverview";
import { memo } from "react";

function Details({
  movieDetails,
  setMovieDetails,
  setListWatched,
  listWatched,
  ratingProps,
}) {
  console.log("Details");

  // const { Actors, Director, Plot } = movieDetails;
  // console.log(Actors, Director, Plot);

  return (
    <div className="details">
      <MovieDetailsHeader
        details={movieDetails}
        setMovieDetails={setMovieDetails}
      />
      {/* <p>{avgRating}</p> */}
      <section>
        <Rating
          setListWatched={setListWatched}
          movieDetails={movieDetails}
          listWatched={listWatched}
          setMovieDetails={setMovieDetails}
          ratingProps={ratingProps}
        />
        <DetailsOverview details={movieDetails} />
      </section>
    </div>
  );
}

export default memo(Details);
