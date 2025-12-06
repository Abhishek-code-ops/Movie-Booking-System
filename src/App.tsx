import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { MovieCard } from './components/MovieCard';
import { EventCard } from './components/EventCard';
import { MovieDetail } from './components/MovieDetail';
import { SeatSelection } from './components/SeatSelection';
import { BookingConfirmation } from './components/BookingConfirmation';
import { AuthModal } from './components/AuthModal';
import { LocationSelector } from './components/LocationSelector';
import { SideMenu } from './components/SideMenu';
import { EventDetail } from './components/EventDetail';
import { movies, theaters, events } from './data/mockData';
import { Movie, Theater, Seat, Booking, Event } from './types';
import { ChevronRight } from 'lucide-react';

type View = 'home' | 'movie-detail' | 'seat-selection' | 'confirmation' | 'event-detail';

export default function App() {
  const [currentView, setCurrentView] = useState<View>('home');
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [selectedTheater, setSelectedTheater] = useState<Theater | null>(null);
  const [selectedShowtime, setSelectedShowtime] = useState<string>('');
  const [booking, setBooking] = useState<Booking | null>(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showLocationModal, setShowLocationModal] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [user, setUser] = useState<{ email: string; name: string } | null>(null);
  const [currentCity, setCurrentCity] = useState('Mumbai');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('All');

  // Check for existing user session on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleLogin = (loggedInUser: { email: string; name: string }) => {
    setUser(loggedInUser);
    setShowAuthModal(false);
  };

  const handleSignOut = () => {
    localStorage.removeItem('currentUser');
    setUser(null);
  };

  const handleMovieClick = (movie: Movie) => {
    setSelectedMovie(movie);
    setCurrentView('movie-detail');
  };

  const handleEventClick = (event: Event) => {
    setSelectedEvent(event);
    setCurrentView('event-detail');
  };

  const handleBooking = (theater: Theater, showtime: string) => {
    // Check if user is logged in before allowing booking
    if (!user) {
      setShowAuthModal(true);
      return;
    }

    setSelectedTheater(theater);
    setSelectedShowtime(showtime);
    setCurrentView('seat-selection');
  };

  const handleEventBooking = () => {
    if (!user) {
      setShowAuthModal(true);
      return;
    }
    alert('Event booking feature coming soon!');
  };

  const handleSeatConfirm = (seats: Seat[]) => {
    if (!selectedMovie || !selectedTheater) return;

    const totalPrice = seats.reduce((sum, seat) => sum + seat.price, 0);
    const newBooking: Booking = {
      movie: selectedMovie,
      theater: selectedTheater,
      showtime: selectedShowtime,
      seats,
      date: 'Saturday, 7 Dec 2024',
      totalPrice
    };
    
    setBooking(newBooking);
    setCurrentView('confirmation');
  };

  const handleNewBooking = () => {
    setCurrentView('home');
    setSelectedMovie(null);
    setSelectedEvent(null);
    setSelectedTheater(null);
    setSelectedShowtime('');
    setBooking(null);
  };

  const handleBackToMovieDetail = () => {
    setCurrentView('movie-detail');
  };

  const handleBackToHome = () => {
    setCurrentView('home');
    setSelectedEvent(null);
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  const handleNavClick = (category: string) => {
    setActiveCategory(category);
    setCurrentView('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCategoryClick = (category: string) => {
    setActiveCategory(category);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Filter movies based on search query
  const filteredMovies = movies.filter(movie => 
    movie.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    movie.genre.some(g => g.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  // Filter events based on search query and active category
  const filteredEvents = events.filter(event => {
    const matchesSearch = event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.category.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = activeCategory === 'All' || 
      activeCategory === 'Movies' ||
      event.category === activeCategory ||
      (activeCategory === 'Events' && ['Music', 'Comedy'].includes(event.category));
    
    return matchesSearch && matchesCategory;
  });

  if (currentView === 'confirmation' && booking) {
    return <BookingConfirmation booking={booking} onNewBooking={handleNewBooking} />;
  }

  if (currentView === 'seat-selection' && selectedMovie && selectedTheater) {
    return (
      <SeatSelection
        movie={selectedMovie}
        theater={selectedTheater}
        showtime={selectedShowtime}
        onConfirm={handleSeatConfirm}
        onBack={handleBackToMovieDetail}
      />
    );
  }

  if (currentView === 'event-detail' && selectedEvent) {
    return (
      <div>
        <Header
          user={user}
          onSignInClick={() => setShowAuthModal(true)}
          onSignOut={handleSignOut}
          onLocationClick={() => setShowLocationModal(true)}
          onMenuClick={() => setShowMenu(true)}
          currentCity={currentCity}
          onSearch={handleSearch}
          onNavClick={handleNavClick}
        />
        <EventDetail
          event={selectedEvent}
          onBook={handleEventBooking}
          onBack={handleBackToHome}
        />
      </div>
    );
  }

  if (currentView === 'movie-detail' && selectedMovie) {
    return (
      <div>
        <Header
          user={user}
          onSignInClick={() => setShowAuthModal(true)}
          onSignOut={handleSignOut}
          onLocationClick={() => setShowLocationModal(true)}
          onMenuClick={() => setShowMenu(true)}
          currentCity={currentCity}
          onSearch={handleSearch}
          onNavClick={handleNavClick}
        />
        <MovieDetail
          movie={selectedMovie}
          theaters={theaters}
          onBooking={handleBooking}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        user={user}
        onSignInClick={() => setShowAuthModal(true)}
        onSignOut={handleSignOut}
        onLocationClick={() => setShowLocationModal(true)}
        onMenuClick={() => setShowMenu(true)}
        currentCity={currentCity}
        onSearch={handleSearch}
        onNavClick={handleNavClick}
      />
      
      {showAuthModal && (
        <AuthModal
          onClose={() => setShowAuthModal(false)}
          onLogin={handleLogin}
        />
      )}

      {showLocationModal && (
        <LocationSelector
          currentCity={currentCity}
          onSelectCity={setCurrentCity}
          onClose={() => setShowLocationModal(false)}
        />
      )}

      {showMenu && (
        <SideMenu
          onClose={() => setShowMenu(false)}
          user={user}
          onSignOut={handleSignOut}
          onSignInClick={() => {
            setShowMenu(false);
            setShowAuthModal(true);
          }}
        />
      )}

      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <h1 className="text-3xl md:text-5xl mb-4">Welcome to Movie Booking System</h1>
          <p className="text-lg md:text-xl opacity-90">Book tickets for Movies, Events, Plays & Sports in {currentCity}</p>
          {searchQuery && (
            <p className="text-sm mt-2 opacity-80">Showing results for &quot;{searchQuery}&quot;</p>
          )}
          {activeCategory !== 'All' && (
            <p className="text-sm mt-2 opacity-80">Category: {activeCategory}</p>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Recommended Movies */}
        {(activeCategory === 'All' || activeCategory === 'Movies') && (
          <section className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl">
                {searchQuery ? 'Movie Results' : 'Recommended Movies'}
              </h2>
              <button 
                className="flex items-center gap-1 text-red-600 hover:text-red-700"
                onClick={() => handleCategoryClick('Movies')}
              >
                See All
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
            {filteredMovies.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                {filteredMovies.slice(0, activeCategory === 'Movies' ? filteredMovies.length : 4).map((movie) => (
                  <MovieCard
                    key={movie.id}
                    movie={movie}
                    onClick={() => handleMovieClick(movie)}
                  />
                ))}
              </div>
            ) : (
              <p className="text-gray-600 text-center py-8">No movies found matching your search.</p>
            )}
          </section>
        )}

        {/* The Best of Live Events */}
        {(activeCategory === 'All' || ['Events', 'Music', 'Comedy', 'Sports', 'Plays', 'Activities'].includes(activeCategory)) && (
          <section className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl">
                {searchQuery ? 'Event Results' : 
                 activeCategory !== 'All' ? activeCategory : 
                 'The Best of Live Events'}
              </h2>
              <button 
                className="flex items-center gap-1 text-red-600 hover:text-red-700"
                onClick={() => handleCategoryClick('Events')}
              >
                See All
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
            {filteredEvents.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                {filteredEvents.map((event) => (
                  <EventCard 
                    key={event.id} 
                    event={event}
                    onClick={() => handleEventClick(event)}
                  />
                ))}
              </div>
            ) : (
              <p className="text-gray-600 text-center py-8">No events found matching your criteria.</p>
            )}
          </section>
        )}

        {/* Categories */}
        {activeCategory === 'All' && !searchQuery && (
          <section>
            <h2 className="text-2xl mb-6">Browse by Categories</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {[
                { name: 'Movies', icon: '🎬' },
                { name: 'Events', icon: '🎉' },
                { name: 'Plays', icon: '🎭' },
                { name: 'Sports', icon: '⚽' },
                { name: 'Activities', icon: '🎨' },
                { name: 'Music', icon: '🎵' },
                { name: 'Comedy', icon: '😂' },
                { name: 'Stream', icon: '📺' }
              ].map((category) => (
                <button
                  key={category.name}
                  onClick={() => handleCategoryClick(category.name)}
                  className="bg-white rounded-lg p-6 text-center shadow-sm hover:shadow-md transition-shadow cursor-pointer border border-gray-200"
                >
                  <div className="w-12 h-12 bg-red-100 rounded-full mx-auto mb-3 flex items-center justify-center">
                    <span className="text-2xl">{category.icon}</span>
                  </div>
                  <h3 className="text-gray-900">{category.name}</h3>
                </button>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="mb-4">Movies Now Showing</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                {movies.slice(0, 3).map(movie => (
                  <li 
                    key={movie.id}
                    className="hover:text-white cursor-pointer"
                    onClick={() => handleMovieClick(movie)}
                  >
                    {movie.title}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="mb-4">Upcoming Events</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                {events.slice(0, 3).map(event => (
                  <li 
                    key={event.id}
                    className="hover:text-white cursor-pointer"
                    onClick={() => handleEventClick(event)}
                  >
                    {event.title}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="mb-4">Quick Links</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li className="hover:text-white cursor-pointer">About Us</li>
                <li className="hover:text-white cursor-pointer">Contact Us</li>
                <li className="hover:text-white cursor-pointer">Terms & Conditions</li>
                <li className="hover:text-white cursor-pointer">Privacy Policy</li>
              </ul>
            </div>
            <div>
              <h3 className="mb-4">Follow Us</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li className="hover:text-white cursor-pointer">Facebook</li>
                <li className="hover:text-white cursor-pointer">Twitter</li>
                <li className="hover:text-white cursor-pointer">Instagram</li>
                <li className="hover:text-white cursor-pointer">YouTube</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
            <p>&copy; 2024 Movie Booking System. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
