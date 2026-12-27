export default function DetailsOverview({ details }) {
  return (
    <div className="details-overview">
      <p>
        <em>{details?.Plot}</em>
      </p>
      <p>Starring actors: {details?.Actors}</p>
      <p>Directed by: {details?.Director}</p>
    </div>
  );
}
