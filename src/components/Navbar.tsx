import React, { useState } from 'react';
import { useAuction } from '../context/AuctionContext';
import {
  Plus,
  User as UserIcon,
  LogOut,
  Heart,
  Gavel,
  Radio,
  Sparkles,
  ChevronDown,
  Shield,
  Eye,
  RotateCcw,
  Edit3,
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const {
    user,
    activeView,
    setActiveView,
    setIsAuthModalOpen,
    setAuthStep,
    setIsListWorkModalOpen,
    logout,
    watchlist,
    sculptures,
    simulateLiveRoomBid,
    liveSimulationActive,
    setLiveSimulationActive,
    isAdminMode,
    setIsAdminMode,
    resetToDefaultSculptures,
  } = useAuction();

  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);

  // Count user's active bids
  const userActiveBidsCount = user
    ? sculptures.filter((s) => s.bids.some((b) => b.bidderId === user.id)).length
    : 0;

  const handleSignInClick = () => {
    setAuthStep('signin');
    setIsAuthModalOpen(true);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-gray-200 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
        {/* Left: Brand Logo & Navigation */}
        <div className="flex items-center space-x-8">
          <button
            id="nav-logo-btn"
            onClick={() => setActiveView('auctions')}
            className="flex items-center space-x-2.5 group cursor-pointer text-left focus:outline-none"
          >
            {/* Custom geometric Forma sculpture symbol */}
            <div className="w-8 h-8 rounded-lg bg-black flex items-center justify-center shadow-md shadow-black/10 group-hover:scale-105 transition-transform">
              <svg viewBox="0 0 24 24" className="w-4.5 h-4.5 text-white fill-current" stroke="none">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 14.5h-2v-2h2v2zm0-4h-2V7h2v5.5z" opacity="0.3"/>
                <path d="M12 3C7.03 3 3 7.03 3 12c0 2.48 1.01 4.73 2.65 6.35L17.65 6.35C16.03 4.71 13.78 3 12 3zm6.35 2.65L6.35 17.65C7.97 19.29 10.22 21 12 21c4.97 0 9-4.03 9-9 0-2.48-1.01-4.73-2.65-6.35z"/>
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold tracking-tight text-gray-900 font-serif group-hover:text-black transition-colors">
                Sculptures
              </span>
              <span className="text-[10px] tracking-widest uppercase text-gray-500 -mt-1 font-sans">
                Creatives Garage
              </span>
            </div>
          </button>

          {/* Primary Nav Links */}
          <nav className="hidden md:flex items-center space-x-1">
            <button
              id="nav-link-auctions"
              onClick={() => setActiveView('auctions')}
              className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition-colors ${
                activeView === 'auctions'
                  ? 'text-gray-900 bg-gray-100 font-semibold'
                  : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              Auctions
            </button>

            {user && (
              <button
                id="nav-link-dashboard"
                onClick={() => setActiveView('dashboard')}
                className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition-colors flex items-center space-x-1.5 ${
                  activeView === 'dashboard'
                    ? 'text-gray-900 bg-gray-100 font-semibold'
                    : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                <span>Dashboard</span>
                {userActiveBidsCount > 0 && (
                  <span className="bg-black text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                    {userActiveBidsCount}
                  </span>
                )}
              </button>
            )}
          </nav>
        </div>

        {/* Right Action Controls */}
        <div className="flex items-center space-x-2.5 sm:space-x-3">
          {/* Admin Mode vs Client Preview Toggle */}
          <button
            id="nav-admin-toggle-btn"
            onClick={() => setIsAdminMode(!isAdminMode)}
            title={
              isAdminMode
                ? 'Admin Mode is Active: You can edit sculpture info and upload photos locally. Click to preview Client view.'
                : 'Client Preview Mode: You are seeing what buyers see without edit buttons. Click to switch to Admin mode.'
            }
            className={`flex items-center space-x-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
              isAdminMode
                ? 'bg-black text-white border-black hover:bg-neutral-800 shadow-sm'
                : 'bg-gray-100 text-gray-600 border-gray-200 hover:text-gray-900 hover:bg-gray-200'
            }`}
          >
            {isAdminMode ? (
              <>
                <Shield className="w-3.5 h-3.5 text-emerald-400" />
                <span>Admin Mode</span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
              </>
            ) : (
              <>
                <Eye className="w-3.5 h-3.5" />
                <span>Client View</span>
              </>
            )}
          </button>

          {/* Live auction simulator trigger for demo */}
          <button
            id="nav-sim-bid-btn"
            title={liveSimulationActive ? 'Live room bids active (auto ticks)' : 'Live simulation paused'}
            onClick={() => simulateLiveRoomBid()}
            className="hidden xl:flex items-center space-x-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-600 hover:text-gray-900 hover:bg-gray-200 border border-gray-200 transition-colors cursor-pointer"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>Simulate Room Bid</span>
          </button>

          {/* User Logged In State */}
          {user ? (
            <div className="flex items-center space-x-2 sm:space-x-3">
              {/* + List Work Button */}
              <button
                id="nav-list-work-btn"
                onClick={() => setIsListWorkModalOpen(true)}
                className="flex items-center space-x-1.5 px-3 py-1.5 rounded-md text-xs sm:text-sm font-medium bg-gray-100 hover:bg-gray-200 text-gray-900 border border-gray-200 transition-all cursor-pointer shadow-sm"
              >
                <Plus className="w-3.5 h-3.5 text-gray-700" />
                <span>List Work</span>
              </button>

              {/* User Dropdown Profile Pill */}
              <div className="relative">
                <button
                  id="nav-user-menu-btn"
                  onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
                  className="flex items-center space-x-2 p-1 sm:px-2.5 sm:py-1 rounded-full bg-gray-100 border border-gray-200 hover:border-gray-300 text-gray-900 transition-all cursor-pointer"
                >
                  <img
                    src={user.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80'}
                    alt={user.name}
                    className="w-7 h-7 rounded-full object-cover border border-gray-300"
                  />
                  <span className="hidden sm:inline text-xs font-semibold text-gray-800 truncate max-w-[120px]">
                    {user.name}
                  </span>
                  <ChevronDown className="w-3 h-3 text-gray-500" />
                </button>

                {/* Dropdown Menu */}
                {isProfileMenuOpen && (
                  <>
                    <div
                      className="fixed inset-0 z-40"
                      onClick={() => setIsProfileMenuOpen(false)}
                    />
                    <div className="absolute right-0 mt-2 w-64 rounded-xl bg-white border border-gray-200 shadow-2xl z-50 py-2 text-sm">
                      <div className="px-4 py-2.5 border-b border-gray-100">
                        <p className="text-xs text-gray-400">Signed in as</p>
                        <p className="font-semibold text-gray-900 truncate">{user.name}</p>
                        <p className="text-xs text-gray-500 truncate">{user.email}</p>
                        {user.organization && (
                          <span className="inline-block mt-1 text-[10px] bg-gray-100 px-2 py-0.5 rounded text-gray-600 border border-gray-200">
                            {user.organization}
                          </span>
                        )}
                      </div>

                      <div className="py-1">
                        <button
                          onClick={() => {
                            setActiveView('dashboard');
                            setIsProfileMenuOpen(false);
                          }}
                          className="w-full text-left px-4 py-2 text-xs text-gray-700 hover:text-black hover:bg-gray-50 flex items-center space-x-2"
                        >
                          <Gavel className="w-3.5 h-3.5 text-gray-700" />
                          <span>My Bids & Lots</span>
                        </button>
                        <button
                          onClick={() => {
                            setIsListWorkModalOpen(true);
                            setIsProfileMenuOpen(false);
                          }}
                          className="w-full text-left px-4 py-2 text-xs text-gray-700 hover:text-black hover:bg-gray-50 flex items-center space-x-2"
                        >
                          <Plus className="w-3.5 h-3.5 text-gray-500" />
                          <span>List Contemporary Sculpture</span>
                        </button>
                        <button
                          onClick={() => {
                            setIsAdminMode(!isAdminMode);
                            setIsProfileMenuOpen(false);
                          }}
                          className="w-full text-left px-4 py-2 text-xs text-gray-700 hover:text-black hover:bg-gray-50 flex items-center space-x-2"
                        >
                          <Shield className="w-3.5 h-3.5 text-black" />
                          <span>Toggle Admin Mode ({isAdminMode ? 'On' : 'Off'})</span>
                        </button>
                        <button
                          onClick={() => {
                            if (confirm('Restore all sculptures to original WATU catalog release?')) {
                              resetToDefaultSculptures();
                            }
                            setIsProfileMenuOpen(false);
                          }}
                          className="w-full text-left px-4 py-2 text-xs text-gray-500 hover:text-gray-800 hover:bg-gray-50 flex items-center space-x-2"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          <span>Reset Catalog to Defaults</span>
                        </button>
                      </div>

                      <div className="pt-1 border-t border-gray-100">
                        <button
                          id="nav-sign-out-btn"
                          onClick={() => {
                            setIsProfileMenuOpen(false);
                            logout();
                          }}
                          className="w-full text-left px-4 py-2 text-xs text-rose-600 hover:bg-rose-50 flex items-center space-x-2"
                        >
                          <LogOut className="w-3.5 h-3.5" />
                          <span>Sign out</span>
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>

              {/* Direct Sign out button */}
              <button
                id="nav-quick-signout-btn"
                onClick={logout}
                className="hidden sm:flex items-center space-x-1 px-3 py-1.5 rounded-md text-xs font-medium text-gray-600 hover:text-black hover:bg-gray-100 transition-colors cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5 text-gray-500" />
                <span>Sign out</span>
              </button>
            </div>
          ) : (
            /* Sign in Button */
            <button
              id="nav-sign-in-btn"
              onClick={handleSignInClick}
              className="px-5 py-2 rounded-md text-sm font-semibold bg-black hover:bg-neutral-800 text-white transition-all shadow-sm active:scale-98 cursor-pointer"
            >
              Sign in
            </button>
          )}
        </div>
      </div>
    </header>
  );
};

