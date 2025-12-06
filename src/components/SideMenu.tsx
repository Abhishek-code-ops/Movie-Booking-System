import { X, Film, Calendar, Theater, Trophy, Activity, Tv, User, Settings, HelpCircle, LogOut } from 'lucide-react';

interface SideMenuProps {
  onClose: () => void;
  user?: { email: string; name: string } | null;
  onSignOut?: () => void;
  onSignInClick?: () => void;
}

export function SideMenu({ onClose, user, onSignOut, onSignInClick }: SideMenuProps) {
  const menuItems = [
    { icon: Film, label: 'Movies', href: '#movies' },
    { icon: Calendar, label: 'Events', href: '#events' },
    { icon: Theater, label: 'Plays', href: '#plays' },
    { icon: Trophy, label: 'Sports', href: '#sports' },
    { icon: Activity, label: 'Activities', href: '#activities' },
    { icon: Tv, label: 'Stream', href: '#stream' },
  ];

  const accountItems = user ? [
    { icon: User, label: 'My Profile', href: '#profile' },
    { icon: Calendar, label: 'My Bookings', href: '#bookings' },
    { icon: Settings, label: 'Settings', href: '#settings' },
    { icon: HelpCircle, label: 'Help & Support', href: '#help' },
  ] : [];

  return (
    <div className="fixed inset-0 z-50">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/50" onClick={onClose}></div>
      
      {/* Menu */}
      <div className="absolute right-0 top-0 bottom-0 w-80 bg-white shadow-2xl overflow-y-auto">
        <div className="p-6">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xl">Menu</h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* User Section */}
          {user ? (
            <div className="mb-6 p-4 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-lg">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="font-medium">{user.name}</p>
                  <p className="text-sm opacity-90">{user.email}</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="mb-6">
              <button
                onClick={() => {
                  onClose();
                  onSignInClick?.();
                }}
                className="w-full px-4 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
              >
                Sign In / Sign Up
              </button>
            </div>
          )}

          {/* Main Menu */}
          <div className="mb-6">
            <h3 className="text-xs text-gray-500 uppercase mb-3">Browse</h3>
            <nav className="space-y-1">
              {menuItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={onClose}
                  className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <item.icon className="w-5 h-5 text-gray-600" />
                  <span>{item.label}</span>
                </a>
              ))}
            </nav>
          </div>

          {/* Account Section */}
          {user && accountItems.length > 0 && (
            <div className="mb-6">
              <h3 className="text-xs text-gray-500 uppercase mb-3">Account</h3>
              <nav className="space-y-1">
                {accountItems.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={onClose}
                    className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <item.icon className="w-5 h-5 text-gray-600" />
                    <span>{item.label}</span>
                  </a>
                ))}
              </nav>
            </div>
          )}

          {/* Sign Out */}
          {user && (
            <div className="pt-4 border-t">
              <button
                onClick={() => {
                  onSignOut?.();
                  onClose();
                }}
                className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100 transition-colors w-full text-red-600"
              >
                <LogOut className="w-5 h-5" />
                <span>Sign Out</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
