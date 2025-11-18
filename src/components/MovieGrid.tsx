import { Movie } from '../types/movie';
import MovieCard from './MovieCard';
import LoadingSpinner from './LoadingSpinner';

interface MovieGridProps {
  movies: Movie[];
  loading: boolean;
  onMovieClick: (movie: Movie) => void;
}

function MovieGrid({ movies, loading, onMovieClick }: MovieGridProps) {
  if (loading) {
    return <LoadingSpinner />;
  }

  if (movies.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-slate-400 text-xl">No movies found</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} onClick={() => onMovieClick(movie)} />
      ))}
    </div>
  );
}

export default MovieGrid;
