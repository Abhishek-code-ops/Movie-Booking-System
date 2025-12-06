import { Star, Clock, Calendar, Globe } from 'lucide-react';
import { Movie, Theater } from '../types';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface MovieDetailProps {
  movie: Movie;
  theaters: Theater[];
  onBooking: (theater: Theater, showtime: string) => void;
}

export function MovieDetail({ movie, theaters, onBooking }: MovieDetailProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-b from-gray-900 to-gray-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row gap-8">
            {/* Poster */}
            <div className="w-full md:w-64 flex-shrink-0">
              <div className="aspect-[2/3] rounded-lg overflow-hidden shadow-2xl">
                <ImageWithFallback
                  src={movie.image}
                  alt={movie.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Info */}
            <div className="flex-1">
              <h1 className="text-3xl md:text-4xl mb-4">{movie.title}</h1>
              
              <div className="flex items-center gap-4 mb-4 flex-wrap">
                <div className="flex items-center gap-2 bg-gray-800 px-3 py-1 rounded">
                  <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  <span>{movie.rating}/10</span>
                  <span className="text-gray-400 text-sm">({movie.votes} Votes)</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-4 mb-6 text-sm">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  <span>{movie.duration}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  <span>{movie.releaseDate}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Globe className="w-4 h-4" />
                  <span>{movie.language.join(', ')}</span>
                </div>
              </div>

              <div className="mb-6">
                <div className="flex flex-wrap gap-2 mb-4">
                  {movie.genre.map((g) => (
                    <span key={g} className="px-3 py-1 bg-gray-700 rounded-full text-sm">
                      {g}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <p className="text-gray-300 leading-relaxed">{movie.description}</p>
              </div>

              <div className="space-y-3">
                <div>
                  <span className="text-gray-400">Cast: </span>
                  <span>{movie.cast.join(', ')}</span>
                </div>
                <div>
                  <span className="text-gray-400">Director: </span>
                  <span>{movie.director}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Theaters & Showtimes */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h2 className="text-2xl mb-6">Select Theater & Showtime</h2>
        
        <div className="space-y-4">
          {theaters.map((theater) => (
            <div key={theater.id} className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                <div>
                  <h3 className="text-lg mb-1">{theater.name}</h3>
                  <p className="text-sm text-gray-600 mb-2">{theater.location}</p>
                  <div className="flex flex-wrap gap-2">
                    {theater.features.map((feature) => (
                      <span key={feature} className="px-2 py-1 bg-green-50 text-green-700 text-xs rounded">
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-3">
                {theater.showtimes.map((time) => (
                  <button
                    key={time}
                    onClick={() => onBooking(theater, time)}
                    className="px-6 py-2 border-2 border-green-600 text-green-600 rounded hover:bg-green-600 hover:text-white transition-colors"
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
