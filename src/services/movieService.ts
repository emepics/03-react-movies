import axios from "axios";
import type { Movie } from "../types/movie";
interface MovieResponse {
  results: Movie[];
}
export async function fetchMovies(
  query: string,
  signal?: AbortSignal,
): Promise<Movie[]> {
  const { data } = await axios.get<MovieResponse>("/api/movies", {
    params: { query },
    signal,
  });
  return data.results;
}
