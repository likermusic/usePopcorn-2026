const defaultImg =
  "https://ih1.redbubble.net/image.4905811447.8675/flat,750x,075,f-pad,750x1000,f8f8f8.jpg";

export default function MovieDetailsHeader({ details, setMovieDetails }) {
  return (
    <header>
      <button onClick={() => setMovieDetails(null)} className="btn-back">
        &larr;
      </button>
      <img
        src={details?.Poster}
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = defaultImg;
        }}
      />
      <div className="details-overview">
        <h2>{details?.Title}</h2>
        <p>
          {details?.Released} &bull; {details?.Runtime}
        </p>
        <p>{details?.Genre}</p>
        <p>
          <span>⭐️</span>
          {details?.imdbRating} IMDb rating
        </p>
      </div>
    </header>
  );
}
