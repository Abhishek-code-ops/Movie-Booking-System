import { MapPin, X } from 'lucide-react';
import { cities } from '../data/mockData';

interface LocationSelectorProps {
  currentCity: string;
  onSelectCity: (city: string) => void;
  onClose: () => void;
}

export function LocationSelector({ currentCity, onSelectCity, onClose }: LocationSelectorProps) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-2xl w-full p-6 relative max-h-[80vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full"
        >
          <X className="w-5 h-5" />
        </button>

        <h2 className="text-2xl mb-6">Select Your City</h2>

        <div className="mb-6">
          <input
            type="text"
            placeholder="Search for your city"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
          />
        </div>

        <div>
          <h3 className="text-sm text-gray-600 mb-3">Popular Cities</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {cities.map((city) => (
              <button
                key={city}
                onClick={() => {
                  onSelectCity(city);
                  onClose();
                }}
                className={`
                  flex items-center gap-2 px-4 py-3 rounded-lg border-2 transition-colors
                  ${currentCity === city 
                    ? 'border-red-600 bg-red-50 text-red-600' 
                    : 'border-gray-200 hover:border-red-300'
                  }
                `}
              >
                <MapPin className="w-4 h-4" />
                <span>{city}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 p-4 bg-blue-50 rounded-lg">
          <p className="text-sm text-gray-700">
            Don&apos;t see your city? We&apos;re constantly expanding to new locations. Check back soon!
          </p>
        </div>
      </div>
    </div>
  );
}
