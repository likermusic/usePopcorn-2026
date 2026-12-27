export default function WatchedMovie({ movie, setListWatched }) {
  return (
    <li>
      <img src={movie.Poster} alt={movie.Title} />
      <h3>{movie.Title}</h3>
      <div>
        <p>
          <span>⭐️</span>
          <span>{movie.rating}</span>
        </p>
        <p>
          <span>🌟</span>
          <span>{movie.imdbRating}</span>
        </p>
        <p>
          <span>⏳</span>
          <span>{movie.Runtime}</span>
        </p>
        {/* <button
          class="btn-delete"
          onClick={() =>
            setListWatched((prev) => {
              const listWatched = [...prev];
              listWatched.splice(ind, 1);
              return listWatched;
            })
          }
        >
          x
        </button> */}

        <button
          className="btn-delete"
          onClick={() =>
            setListWatched((prev) =>
              prev.filter((el) => el.imdbID !== movie.imdbID),
            )
          }
        >
          x
        </button>
      </div>
    </li>
  );
}
