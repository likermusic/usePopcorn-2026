import { useState } from "react";
import { getMovies } from "../api";
import { debounce } from "../utils";
// import _ from "lodash";

export default function Search({
  setError,
  setNumResults,
  setMovies,
  setLoading,
}) {
  // const searchHandler = _.debounce(async function (event) {
  //   console.log(event.target.value);

  //   if (!event.target.value) {
  //     setError(null);
  //     return;
  //   }
  //   try {
  //     setError(null);
  //     setLoading(true);
  //     const value = event.target.value;
  //     const data = await getMovies(value);
  //     setLoading(false);
  //     setMovies(data.Search);
  //     setNumResults(data.totalResults);
  //   } catch (error) {
  //     setError(error.message);
  //     setLoading(false);
  //     setMovies([]);
  //     setNumResults(0);
  //   }
  // }, 700);

  async function searchHandler(value) {
    console.log(value);

    if (!value) {
      setError(null);
      return;
    }
    try {
      setError(null);
      setLoading(true);
      const data = await getMovies(value);
      setLoading(false);
      setMovies(data.Search);
      setNumResults(data.totalResults);
    } catch (error) {
      setError(error.message);
      setLoading(false);
      setMovies([]);
      setNumResults(0);
    }
  }

  const debouncedSearchHandler = debounce(searchHandler, 800);

  return (
    <input
      onChange={(event) => debouncedSearchHandler(event.target.value)}
      className="search"
      type="text"
      placeholder="Search movies..."
    />
  );
}
