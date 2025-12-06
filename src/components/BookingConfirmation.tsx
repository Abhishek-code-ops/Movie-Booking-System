import { CheckCircle, Download, Share2 } from 'lucide-react';
import { Booking } from '../types';

interface BookingConfirmationProps {
  booking: Booking;
  onNewBooking: () => void;
}

export function BookingConfirmation({ booking, onNewBooking }: BookingConfirmationProps) {
  const bookingId = `BMS${Math.random().toString(36).substring(2, 10).toUpperCase()}`;

  const handleDownload = () => {
    const bookingDetails = `
Movie Booking System - Ticket Confirmation

Booking ID: ${bookingId}
Movie: ${booking.movie.title}
Theater: ${booking.theater.name}
Location: ${booking.theater.location}
Date: ${booking.date}
Show Time: ${booking.showtime}
Seats: ${booking.seats.map(s => s.id).join(', ')}
Total Amount: ₹${booking.totalPrice}

Please present this ticket at the venue.
    `.trim();

    const blob = new Blob([bookingDetails], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ticket-${bookingId}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  const handleShare = () => {
    const shareText = `I just booked tickets for ${booking.movie.title} at ${booking.theater.name}! 🎬\n\nShow: ${booking.showtime} on ${booking.date}\nSeats: ${booking.seats.map(s => s.id).join(', ')}`;
    
    if (navigator.share) {
      navigator.share({
        title: 'Movie Ticket Booking',
        text: shareText,
      }).catch(() => {
        // Fallback to clipboard
        copyToClipboard(shareText);
      });
    } else {
      copyToClipboard(shareText);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text).then(() => {
      alert('Booking details copied to clipboard!');
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-2xl mx-auto px-4">
        {/* Success Message */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-4">
            <CheckCircle className="w-12 h-12 text-green-600" />
          </div>
          <h1 className="text-3xl mb-2 text-gray-900">Booking Confirmed!</h1>
          <p className="text-gray-600">Your tickets have been booked successfully</p>
        </div>

        {/* Ticket */}
        <div className="bg-white rounded-lg shadow-lg overflow-hidden mb-6">
          {/* Header */}
          <div className="bg-gradient-to-r from-red-600 to-red-700 text-white p-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="text-sm opacity-90 mb-1">Booking ID</p>
                <p className="text-xl">{bookingId}</p>
              </div>
              <div className="text-right">
                <p className="text-sm opacity-90 mb-1">Total Amount</p>
                <p className="text-2xl">₹ {booking.totalPrice}</p>
              </div>
            </div>
          </div>

          {/* Ticket Details */}
          <div className="p-6">
            <h2 className="text-2xl mb-4 text-gray-900">{booking.movie.title}</h2>
            
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div>
                <p className="text-sm text-gray-600 mb-1">Theater</p>
                <p className="text-gray-900">{booking.theater.name}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Location</p>
                <p className="text-gray-900">{booking.theater.location}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Date</p>
                <p className="text-gray-900">{booking.date}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Show Time</p>
                <p className="text-gray-900">{booking.showtime}</p>
              </div>
            </div>

            <div className="border-t pt-4">
              <p className="text-sm text-gray-600 mb-2">Seats</p>
              <div className="flex flex-wrap gap-2">
                {booking.seats.map((seat) => (
                  <span key={seat.id} className="px-3 py-1 bg-gray-100 rounded text-gray-900">
                    {seat.id}
                  </span>
                ))}
              </div>
            </div>

            {/* QR Code Placeholder */}
            <div className="mt-6 flex justify-center">
              <div className="w-48 h-48 bg-gray-100 rounded-lg flex items-center justify-center">
                <div className="text-center text-gray-500">
                  <svg className="w-32 h-32 mx-auto mb-2" viewBox="0 0 100 100">
                    <rect x="0" y="0" width="30" height="30" fill="currentColor" />
                    <rect x="35" y="0" width="30" height="30" fill="currentColor" />
                    <rect x="70" y="0" width="30" height="30" fill="currentColor" />
                    <rect x="0" y="35" width="30" height="30" fill="currentColor" />
                    <rect x="70" y="35" width="30" height="30" fill="currentColor" />
                    <rect x="0" y="70" width="30" height="30" fill="currentColor" />
                    <rect x="35" y="70" width="30" height="30" fill="currentColor" />
                    <rect x="70" y="70" width="30" height="30" fill="currentColor" />
                  </svg>
                  <p className="text-xs">Scan at venue</p>
                </div>
              </div>
            </div>
          </div>

          {/* Dotted separator */}
          <div className="border-t-2 border-dashed border-gray-200 mx-6"></div>

          {/* Important Info */}
          <div className="p-6 bg-gray-50">
            <h3 className="text-sm text-gray-900 mb-2">Important Information</h3>
            <ul className="text-xs text-gray-600 space-y-1">
              <li>• Please carry a valid ID proof to the venue</li>
              <li>• Entry is allowed 15 minutes before showtime</li>
              <li>• Outside food and beverages are not allowed</li>
              <li>• Ticket once booked cannot be cancelled or exchanged</li>
            </ul>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-4 mb-8">
          <button
            onClick={handleDownload}
            className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <Download className="w-5 h-5" />
            Download Ticket
          </button>
          <button
            onClick={handleShare}
            className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <Share2 className="w-5 h-5" />
            Share
          </button>
        </div>

        {/* New Booking Button */}
        <button
          onClick={onNewBooking}
          className="w-full px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
        >
          Book More Tickets
        </button>
      </div>
    </div>
  );
}