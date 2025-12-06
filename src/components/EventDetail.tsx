import { Calendar, MapPin, Clock, Users } from 'lucide-react';
import { Event } from '../types';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface EventDetailProps {
  event: Event;
  onBook: () => void;
  onBack: () => void;
}

export function EventDetail({ event, onBook, onBack }: EventDetailProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-b from-gray-900 to-gray-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <button
            onClick={onBack}
            className="mb-4 text-white hover:text-gray-300 flex items-center gap-2"
          >
            ← Back to Events
          </button>
          
          <div className="flex flex-col md:flex-row gap-8">
            {/* Image */}
            <div className="w-full md:w-96 flex-shrink-0">
              <div className="aspect-[4/3] rounded-lg overflow-hidden shadow-2xl">
                <ImageWithFallback
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Info */}
            <div className="flex-1">
              <div className="inline-block px-3 py-1 bg-red-600 rounded-full text-sm mb-4">
                {event.category}
              </div>
              
              <h1 className="text-3xl md:text-4xl mb-6">{event.title}</h1>

              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-gray-400" />
                  <span>{event.date}</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-gray-400" />
                  <span>{event.venue}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-gray-400" />
                  <span>{event.duration}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Users className="w-5 h-5 text-gray-400" />
                  <span>{event.ageRating}</span>
                </div>
              </div>

              <div className="mb-6">
                <h2 className="text-xl mb-3">About the Event</h2>
                <p className="text-gray-300 leading-relaxed">{event.description}</p>
              </div>

              <div className="flex items-center gap-4 flex-wrap">
                <div>
                  <p className="text-sm text-gray-400 mb-1">Starting from</p>
                  <p className="text-2xl">{event.price}</p>
                </div>
                <button
                  onClick={onBook}
                  className="px-8 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                >
                  Book Tickets
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Additional Info */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg p-6 shadow-sm">
            <h3 className="text-lg mb-4">Venue Information</h3>
            <p className="text-gray-600 mb-4">{event.venue}</p>
            <div className="aspect-video bg-gray-200 rounded-lg flex items-center justify-center">
              <MapPin className="w-12 h-12 text-gray-400" />
            </div>
          </div>

          <div className="bg-white rounded-lg p-6 shadow-sm">
            <h3 className="text-lg mb-4">Important Information</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>• Arrive at least 30 minutes before the event starts</li>
              <li>• Carry a valid ID proof for entry</li>
              <li>• Age restriction: {event.ageRating}</li>
              <li>• No outside food or beverages allowed</li>
              <li>• Tickets once booked cannot be cancelled or exchanged</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
