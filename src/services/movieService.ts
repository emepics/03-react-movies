import axios from "axios";
import type { Movie } from "../types/movie";

interface MovieResponse {
  results: Movie[];
}

export async function fetchMovies(
  query: string,
  signal?: AbortSignal,
): Promise<Movie[]> {
  const token = import.meta.env.VITE_TMDB_TOKEN?.trim();

  if (token) {
    const { data } = await axios.get<MovieResponse>(
      "https://api.themoviedb.org/3/search/movie",
      {
        headers: { Authorization: `Bearer ${token}` },
        params: { query },
        signal,
      },
    );
    return data.results;
  }

  // Vercel adds the private token on the server.
  const { data } = await axios.get<MovieResponse>("/api/movies", {
    params: { query },
    signal,
  });
  return data.results;
}
