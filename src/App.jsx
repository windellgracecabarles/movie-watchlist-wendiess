import { useEffect, useState } from "react";

import Layout from "./layouts/Layout";
import MovieList from "./components/MovieList";
import AddMovieForm from "./components/AddMovieForm";
import FilterBar from "./components/FilterBar";
import SummaryBar from "./components/SummaryBar";
import moviesData from "./data/movies";

import { searchMovies, toWatchlistMovie } from "./api/tmdb";
import SearchBar from "./components/SearchBar";
import SearchResults from "./components/SearchResults";

export default function App() {
  // Task 1: Restore movies from localStorage
  const [movies, setMovies] = useState(() => {
    const saved = localStorage.getItem("movies");

    return saved ? JSON.parse(saved) : moviesData;
  });

  // Task 3: Restore filter from localStorage
  const [filter, setFilter] = useState(() => {
    return localStorage.getItem("filter") || "all";
  });

  // NEW: TMDB Search State
  const [results, setResults] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // Task 1: Save movies
  useEffect(() => {
    localStorage.setItem("movies", JSON.stringify(movies));
  }, [movies]);

  // Task 2: Update browser title
  useEffect(() => {
    document.title = `Movie Watchlist (${movies.length})`;
  }, [movies.length]);

  // Task 3: Save filter
  useEffect(() => {
    localStorage.setItem("filter", filter);
  }, [filter]);

  // NEW: Search TMDB
  useEffect(() => {
    if (!searchTerm) return;

    let isCancelled = false;

    const fetchResults = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const movies = await searchMovies(searchTerm);

        if (!isCancelled) {
          setResults(movies);
        }
      } catch (err) {
        if (!isCancelled) {
          setError("Failed to fetch movies. Try again.");
        }
      } finally {
        if (!isCancelled) {
          setIsLoading(false);
        }
      }
    };

    fetchResults();

    return () => {
      isCancelled = true;
    };
  }, [searchTerm]);

  // Task 2: Toggle Watched
  const handleToggleWatched = (id) => {
    setMovies(
      movies.map((movie) =>
        movie.id === id
          ? { ...movie, watched: !movie.watched }
          : movie
      )
    );
  };

  // Task 3: Delete Movie
  const handleDeleteMovie = (id) => {
    setMovies(
      movies.filter((movie) => movie.id !== id)
    );
  };

  // Task 4 from Lab 03: Add Movie
  const handleAddMovie = (newMovie) => {
    setMovies([...movies, newMovie]);
  };

  // Lab 04 Task 4: Clear All
  const handleClearAll = () => {
    if (
      confirm(
        "Clear your entire watchlist? This cannot be undone."
      )
    ) {
      setMovies([]);
    }
  };

  // Filter movies
  const visibleMovies = movies.filter((movie) => {
    if (filter === "watched") return movie.watched;
    if (filter === "unwatched") return !movie.watched;
    return true;
  });

  // NEW: Add TMDB movie to watchlist
  const handleAddFromSearch = (tmdbMovie) => {
    // Avoid adding duplicates
    if (movies.some((m) => m.id === tmdbMovie.id)) return;

    const watchlistMovie = toWatchlistMovie(tmdbMovie);

    setMovies([...movies, watchlistMovie]);
  };

  return (
    <Layout>

      {/* NEW: TMDB Search */}
      <SearchBar onSearch={setSearchTerm} />

      <SearchResults
        results={results}
        onAdd={handleAddFromSearch}
        isLoading={isLoading}
        error={error}
      />

      {/* EXISTING: Personal Watchlist */}
      <SummaryBar movies={movies} />

      <div className="mb-6">
        <button
          className="btn btn-error btn-sm"
          onClick={handleClearAll}
        >
          Clear All
        </button>
      </div>

      <div className="mb-6">
        <h1 className="text-3xl font-bold">
          My Watchlist
        </h1>

        <p className="opacity-70">
          A collection of movies I've watched and want to watch.
        </p>
      </div>

      <AddMovieForm onAddMovie={handleAddMovie} />

      <FilterBar
        currentFilter={filter}
        onChangeFilter={setFilter}
      />

      <MovieList
        movies={visibleMovies}
        onToggleWatched={handleToggleWatched}
        onDelete={handleDeleteMovie}
      />

    </Layout>
  );
}