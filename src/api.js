export async function getMovies(query) {
  const resp = await fetch(
    `${import.meta.env.VITE_BASE_URL}?apiKey=${import.meta.env.VITE_API_KEY}&s=${query}`,
  );

  if (!resp.ok) throw new Error("Oops. Unknown error");
  const data = await resp.json();
  if (data.Error) throw new Error(data.Error);
  return data;
}

export async function getMovieDescription(id) {
  const resp = await fetch(
    `${import.meta.env.VITE_BASE_URL}/?apiKey=${import.meta.env.VITE_API_KEY}&i=${id}`,
  );

  if (!resp.ok) throw new Error("Oops. Unknown error");
  const data = await resp.json();
  if (data.Error) throw new Error(data.Error);
  return data;
}
