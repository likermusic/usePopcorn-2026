import { useState } from "react";
import Star from "./Star";

export default function Rating({
  setListWatched,
  movieDetails,
  listWatched,
  setMovieDetails,
  ratingProps,
}) {
  // let out = [];
  // for (let i = 0; i < 10; i++) {
  //   out.push(<Star />);
  // }

  const listWatchedMovie = listWatched.find(
    (movie) => movie.imdbID === movieDetails.imdbID,
  );

  const { hoverRating, setHoverRating, rating, setRating } = ratingProps;

  return (
    <div className="rating">
      {!listWatchedMovie && (
        <>
          <div
            style={{
              display: "flex",
              gap: "8px",
            }}
          >
            <span>⭐️</span>
            <span>{hoverRating > 0 ? hoverRating : rating} / 10</span>
          </div>

          <div
            onMouseLeave={() => setHoverRating(0)}
            className="star-list"
            style={{ display: "flex", gap: "5px" }}
          >
            {Array.from({ length: 10 }, (_, ind) => {
              // <Star key={i} isFilled={false} />
              // hoverRating = 4
              const starNumber = ind + 1; //1
              return (
                <Star
                  key={ind}
                  setHoverRating={setHoverRating}
                  number={starNumber}
                  // isFilled={starNumber <= hoverRating}
                  isFilled={
                    (hoverRating === 0 && rating > 0 && starNumber <= rating) ||
                    (hoverRating > 0 && starNumber <= hoverRating)
                  }
                  setRating={setRating}
                />
              );
            })}
          </div>

          {rating ? (
            <button
              onClick={() => {
                setListWatched((prevState) => [
                  ...prevState,
                  { ...movieDetails, rating },
                ]);
                setMovieDetails(null);
              }}
              className="btn-add"
            >
              + Add to list
            </button>
          ) : null}
        </>
      )}

      {listWatchedMovie && (
        <p>
          You rated with movie {listWatchedMovie.rating} <span>⭐️</span>
        </p>
      )}
    </div>
  );
}
