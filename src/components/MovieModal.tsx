import { X, Star, Calendar } from 'lucide-react';
import { Movie } from '../types/movie';
import { getImageUrl } from '../services/movieService';
import { useEffect } from 'react';

interface MovieModalProps {
  movie: Movie;
  onClose: () => void;
}

function MovieModal({ movie, onClose }: MovieModalProps) {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div
        className="bg-slate-800 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative">
          <img
            src={getImageUrl(movie.backdrop_path || movie.poster_path, 'original')}
            alt={movie.title}
            className="w-full h-80 object-cover rounded-t-2xl"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-800 to-transparent" />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 bg-black bg-opacity-50 hover:bg-opacity-75 rounded-full transition-all duration-200"
          >
            <X className="w-6 h-6 text-white" />
          </button>
        </div>

        <div className="p-8 -mt-20 relative">
          <div className="flex gap-6">
            <img
              src={getImageUrl(movie.poster_path)}
              alt={movie.title}
              className="w-48 rounded-lg shadow-2xl hidden sm:block"
            />
            <div className="flex-1">
              <h2 className="text-4xl font-bold text-white mb-4">{movie.title}</h2>

              <div className="flex flex-wrap gap-4 mb-6">
                <div className="flex items-center gap-2 bg-slate-700 px-4 py-2 rounded-lg">
                  <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  <span className="text-white font-semibold">
                    {movie.vote_average.toFixed(1)} / 10
                  </span>
                  <span className="text-slate-400 text-sm">
                    ({movie.vote_count.toLocaleString()} votes)
                  </span>
                </div>
                {movie.release_date && (
                  <div className="flex items-center gap-2 bg-slate-700 px-4 py-2 rounded-lg">
                    <Calendar className="w-5 h-5 text-blue-400" />
                    <span className="text-white">
                      {new Date(movie.release_date).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </span>
                  </div>
                )}
              </div>

              <div className="mb-4">
                <h3 className="text-xl font-semibold text-white mb-2">Overview</h3>
                <p className="text-slate-300 leading-relaxed">
                  {movie.overview || 'No overview available.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MovieModal;
