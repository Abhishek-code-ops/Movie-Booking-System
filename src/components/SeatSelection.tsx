import { useState } from 'react';
import { X } from 'lucide-react';
import { Movie, Theater, Seat } from '../types';

interface SeatSelectionProps {
  movie: Movie;
  theater: Theater;
  showtime: string;
  onConfirm: (seats: Seat[]) => void;
  onBack: () => void;
}

export function SeatSelection({ movie, theater, showtime, onConfirm, onBack }: SeatSelectionProps) {
  const [selectedSeats, setSelectedSeats] = useState<Seat[]>([]);

  // Generate seat layout
  const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'];
  const seatsPerRow = 16;
  const bookedSeats = new Set(['A5', 'A6', 'B8', 'C3', 'C4', 'D10', 'E7', 'E8', 'F12']);

  const getSeatPrice = (row: string): number => {
    if (['A', 'B', 'C'].includes(row)) return 150; // Premium
    if (['D', 'E', 'F'].includes(row)) return 200; // Executive
    return 250; // VIP
  };

  const getSeatType = (seatId: string): 'available' | 'selected' | 'booked' => {
    if (bookedSeats.has(seatId)) return 'booked';
    if (selectedSeats.some(s => s.id === seatId)) return 'selected';
    return 'available';
  };

  const handleSeatClick = (row: string, number: number) => {
    const seatId = `${row}${number}`;
    const type = getSeatType(seatId);

    if (type === 'booked') return;

    if (type === 'selected') {
      setSelectedSeats(selectedSeats.filter(s => s.id !== seatId));
    } else {
      const seat: Seat = {
        id: seatId,
        row,
        number,
        type: 'selected',
        price: getSeatPrice(row)
      };
      setSelectedSeats([...selectedSeats, seat]);
    }
  };

  const totalPrice = selectedSeats.reduce((sum, seat) => sum + seat.price, 0);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl mb-1">{movie.title}</h1>
              <p className="text-sm text-gray-600">{theater.name} | {showtime}</p>
            </div>
            <button 
              onClick={onBack}
              className="p-2 hover:bg-gray-100 rounded-full"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>

      {/* Seat Layout */}
      <div className="max-w-5xl mx-auto px-4 py-8">
        {/* Screen */}
        <div className="mb-8">
          <div className="bg-gradient-to-b from-gray-300 to-gray-400 h-2 rounded-t-full mb-2"></div>
          <p className="text-center text-sm text-gray-600">Screen this way</p>
        </div>

        {/* Legend */}
        <div className="flex justify-center gap-6 mb-8 flex-wrap">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-gray-200 border-2 border-gray-300 rounded"></div>
            <span className="text-sm">Available</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-green-500 border-2 border-green-600 rounded"></div>
            <span className="text-sm">Selected</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-gray-400 rounded"></div>
            <span className="text-sm">Booked</span>
          </div>
        </div>

        {/* Seats */}
        <div className="bg-white rounded-lg p-4 md:p-8 shadow-sm overflow-x-auto">
          <div className="min-w-max">
            {rows.map((row, rowIndex) => (
              <div key={row} className="flex items-center gap-2 mb-3">
                <div className="w-8 text-sm text-gray-600">{row}</div>
                <div className="flex gap-2">
                  {Array.from({ length: seatsPerRow }, (_, i) => i + 1).map((number) => {
                    const seatId = `${row}${number}`;
                    const type = getSeatType(seatId);
                    
                    // Add gap in middle for aisle
                    const showGap = number === seatsPerRow / 2;

                    return (
                      <>
                        <button
                          key={seatId}
                          onClick={() => handleSeatClick(row, number)}
                          disabled={type === 'booked'}
                          className={`
                            w-7 h-7 text-xs rounded transition-all
                            ${type === 'available' ? 'bg-gray-200 border-2 border-gray-300 hover:bg-gray-300 cursor-pointer' : ''}
                            ${type === 'selected' ? 'bg-green-500 border-2 border-green-600 text-white' : ''}
                            ${type === 'booked' ? 'bg-gray-400 cursor-not-allowed' : ''}
                          `}
                        >
                          {number}
                        </button>
                        {showGap && <div className="w-8"></div>}
                      </>
                    );
                  })}
                </div>
                <div className="w-8 text-sm text-gray-600">{row}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Price Categories */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white p-4 rounded-lg border-l-4 border-blue-500">
            <p className="text-sm text-gray-600">Premium (A-C)</p>
            <p className="text-lg">₹ 150</p>
          </div>
          <div className="bg-white p-4 rounded-lg border-l-4 border-purple-500">
            <p className="text-sm text-gray-600">Executive (D-F)</p>
            <p className="text-lg">₹ 200</p>
          </div>
          <div className="bg-white p-4 rounded-lg border-l-4 border-amber-500">
            <p className="text-sm text-gray-600">VIP (G-J)</p>
            <p className="text-lg">₹ 250</p>
          </div>
        </div>
      </div>

      {/* Footer */}
      {selectedSeats.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t shadow-lg">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div>
                <p className="text-sm text-gray-600">
                  {selectedSeats.length} Seat{selectedSeats.length > 1 ? 's' : ''} Selected
                </p>
                <p className="text-xs text-gray-500">
                  {selectedSeats.map(s => s.id).join(', ')}
                </p>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="text-sm text-gray-600">Total Amount</p>
                  <p className="text-xl text-gray-900">₹ {totalPrice}</p>
                </div>
                <button
                  onClick={() => onConfirm(selectedSeats)}
                  className="px-8 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                >
                  Proceed to Pay
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
