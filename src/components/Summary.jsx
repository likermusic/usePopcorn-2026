import { memo } from "react";

function Summary({ listWatched }) {
  // const [imdbRating, setImdbRating] = useState(() =>
  //   (
  //     listWatched.reduce((acc, movie) => acc + movie.imdbRating, 0) /
  //     (listWatched.length || 1)
  //   ).toFixed(2),
  // );
  // const [rating, setRating] = useState((0).toFixed(2));
  // const [runtime, setRuntime] = useState(0);

  function calcAvgRating(prop) {
    return (
      listWatched.reduce((acc, movie) => acc + Number(movie[prop]), 0) /
      (listWatched.length || 1)
    ).toFixed(2);
  }

  const runtime =
    listWatched.reduce((acc, movie) => acc + parseInt(movie.Runtime), 0) /
    (listWatched.length || 1);

  console.log("Summary");

  return (
    <div className="summary">
      <h2>Movies you watched</h2>
      <div>
        <p>
          <span>#️⃣</span>
          <span>{listWatched.length} movies</span>
        </p>
        <p>
          <span>⭐️</span>
          <span>{calcAvgRating("imdbRating")}</span>
        </p>
        <p>
          <span>🌟</span>
          <span>{calcAvgRating("rating")}</span>
        </p>
        <p>
          <span>⏳</span>
          <span>{runtime} min</span>
        </p>
      </div>
    </div>
  );
}

export default memo(Summary);
