import { memo } from "react";
import WatchedMovie from "./WatchedMovie";

function ListWatched({ listWatched, setListWatched }) {
  console.log("ListWatched");

  return (
    <ul className="list">
      {listWatched.map((movie) => (
        <WatchedMovie
          movie={movie}
          setListWatched={setListWatched}
          key={movie.imdbID}
        />
      ))}
    </ul>
  );
}

export default memo(ListWatched);
