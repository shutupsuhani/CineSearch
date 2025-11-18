import { Star } from 'lucide-react';
import { Movie } from '../types/movie';
import { getImageUrl } from '../services/movieService';

interface MovieCardProps {
  movie: Movie;
  onClick: () => void;
}

function MovieCard({ movie, onClick }: MovieCardProps) {
  return (
    <div
      onClick={onClick}
      className="group cursor-pointer transform transition-all duration-300 hover:scale-105"
    >
      <div className="relative overflow-hidden rounded-lg shadow-xl bg-slate-800">
        <img
          src={getImageUrl(movie.poster_path)}
          alt={movie.title}
          className="w-full aspect-[2/3] object-cover transition-transform duration-300 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="absolute bottom-0 left-0 right-0 p-4">
            <div className="flex items-center gap-1 mb-2">
              <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
              <span className="text-white font-semibold">{movie.vote_average.toFixed(1)}</span>
            </div>
            <p className="text-white text-sm line-clamp-3">{movie.overview}</p>
          </div>
        </div>
      </div>
      <div className="mt-3">
        <h3 className="text-white font-semibold line-clamp-2 leading-tight">
          {movie.title}
        </h3>
        <p className="text-slate-400 text-sm mt-1">
          {movie.release_date ? new Date(movie.release_date).getFullYear() : 'N/A'}
        </p>
      </div>
    </div>
  );
}

export default MovieCard;
