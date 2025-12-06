import { Calendar, MapPin } from 'lucide-react';
import { Event } from '../types';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface EventCardProps {
  event: Event;
  onClick?: () => void;
}

export function EventCard({ event, onClick }: EventCardProps) {
  return (
    <div className="cursor-pointer group" onClick={onClick}>
      <div className="relative overflow-hidden rounded-lg aspect-[4/3] mb-3">
        <ImageWithFallback
          src={event.image}
          alt={event.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-2 right-2 bg-red-600 px-2 py-1 rounded text-white text-xs">
          {event.category}
        </div>
      </div>
      <div>
        <h3 className="text-gray-900 mb-2 group-hover:text-red-600 transition-colors">{event.title}</h3>
        <div className="flex items-center gap-2 text-sm text-gray-600 mb-1">
          <Calendar className="w-4 h-4" />
          <span>{event.date}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
          <MapPin className="w-4 h-4" />
          <span>{event.venue}</span>
        </div>
        <p className="text-sm text-gray-900">{event.price}</p>
      </div>
    </div>
  );
}