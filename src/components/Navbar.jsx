import { memo } from "react";
import NumResults from "./NumResults";
import Search from "./Search";

function Navbar({
  setError,
  numResults,
  setNumResults,
  setMovies,
  setLoading,
}) {
  console.log("Navbar");

  return (
    <nav className="nav-bar">
      <div className="logo">
        <span role="img">🍿</span>
        <h1>usePopcorn</h1>
      </div>
      <Search
        setError={setError}
        setNumResults={setNumResults}
        setMovies={setMovies}
        setLoading={setLoading}
      />
      <NumResults count={numResults} />
    </nav>
  );
}

export default memo(Navbar);
