import { Star } from 'lucide-react';
import { Movie } from '../types';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface MovieCardProps {
  movie: Movie;
  onClick: () => void;
}

export function MovieCard({ movie, onClick }: MovieCardProps) {
  return (
    <div 
      className="cursor-pointer group"
      onClick={onClick}
    >
      <div className="relative overflow-hidden rounded-lg aspect-[2/3] mb-3">
        <ImageWithFallback
          src={movie.image}
          alt={movie.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-2 left-2 bg-black/70 backdrop-blur-sm px-2 py-1 rounded flex items-center gap-1">
          <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
          <span className="text-white text-xs">{movie.rating}/10</span>
          <span className="text-gray-300 text-xs">({movie.votes})</span>
        </div>
      </div>
      <div>
        <h3 className="text-gray-900 mb-1 group-hover:text-red-600 transition-colors">{movie.title}</h3>
        <p className="text-sm text-gray-600">{movie.genre.join(', ')}</p>
      </div>
    </div>
  );
}
