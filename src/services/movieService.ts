import axios from "axios";
import type { Movie } from "../types/movie";
interface MovieResponse {
  results: Movie[];
}
export async function fetchMovies(
  query: string,
  signal?: AbortSignal,
): Promise<Movie[]> {
  const { data } = await axios.get<MovieResponse>(
    "https://api.themoviedb.org/3/search/movie",
    {
      params: { query },
      signal,
      headers: { Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}` },
    },
  );
  return data.results;
}
