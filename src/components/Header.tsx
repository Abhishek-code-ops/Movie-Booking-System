import { Search, MapPin, ChevronDown, User, LogOut } from 'lucide-react';

interface HeaderProps {
  onSearch?: (query: string) => void;
  user?: { email: string; name: string } | null;
  onSignInClick?: () => void;
  onSignOut?: () => void;
  onLocationClick?: () => void;
  onMenuClick?: () => void;
  currentCity?: string;
  onNavClick?: (category: string) => void;
}

export function Header({ 
  onSearch, 
  user, 
  onSignInClick, 
  onSignOut, 
  onLocationClick, 
  onMenuClick,
  currentCity = 'Mumbai',
  onNavClick
}: HeaderProps) {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-8">
            <div className="text-red-600 cursor-pointer">
              <svg width="180" height="32" viewBox="0 0 180 32" fill="none">
                <text x="0" y="24" fill="currentColor" className="font-bold" fontSize="18">Movie Booking System</text>
              </svg>
            </div>
            
            {/* Search */}
            <div className="hidden md:flex items-center bg-gray-50 rounded-md px-3 py-2 w-96">
              <Search className="w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search for Movies, Events, Plays, Sports and Activities"
                className="bg-transparent border-none outline-none ml-2 w-full text-sm"
                onChange={(e) => onSearch?.(e.target.value)}
              />
            </div>
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-6">
            {/* Location */}
            <div 
              className="hidden lg:flex items-center gap-1 cursor-pointer hover:bg-gray-100 px-3 py-2 rounded-md transition-colors"
              onClick={onLocationClick}
            >
              <MapPin className="w-4 h-4 text-gray-600" />
              <span className="text-sm">{currentCity}</span>
              <ChevronDown className="w-4 h-4 text-gray-600" />
            </div>

            {/* Sign In / User Profile */}
            {user ? (
              <div className="flex items-center gap-3">
                <div className="hidden sm:flex items-center gap-2">
                  <div className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center text-white">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <span className="text-sm">{user.name}</span>
                </div>
                <button
                  onClick={onSignOut}
                  className="p-2 hover:bg-gray-100 rounded-md text-gray-600"
                  title="Sign Out"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <button
                onClick={onSignInClick}
                className="hidden sm:flex items-center gap-2 px-4 py-2 text-sm text-white bg-red-600 rounded-md hover:bg-red-700 transition-colors"
              >
                <User className="w-4 h-4" />
                Sign in
              </button>
            )}

            {/* Menu */}
            <button 
              className="p-2 hover:bg-gray-100 rounded-md"
              onClick={onMenuClick}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="border-t">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-8 h-12 overflow-x-auto">
            <button onClick={() => onNavClick?.('Movies')} className="text-sm whitespace-nowrap hover:text-red-600">Movies</button>
            <button onClick={() => onNavClick?.('Stream')} className="text-sm whitespace-nowrap hover:text-red-600">Stream</button>
            <button onClick={() => onNavClick?.('Events')} className="text-sm whitespace-nowrap hover:text-red-600">Events</button>
            <button onClick={() => onNavClick?.('Plays')} className="text-sm whitespace-nowrap hover:text-red-600">Plays</button>
            <button onClick={() => onNavClick?.('Sports')} className="text-sm whitespace-nowrap hover:text-red-600">Sports</button>
            <button onClick={() => onNavClick?.('Activities')} className="text-sm whitespace-nowrap hover:text-red-600">Activities</button>
          </div>
        </div>
      </div>
    </header>
  );
}