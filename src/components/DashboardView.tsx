import React, { useState } from 'react';
import { useAuction } from '../context/AuctionContext';
import { Sculpture } from '../types';
import { formatCurrency, calculateTimeRemaining } from '../utils/helpers';
import {
  Gavel,
  Heart,
  Layers,
  Award,
  ArrowRight,
  TrendingUp,
  AlertCircle,
  CheckCircle2,
  Clock,
  Plus,
  ShieldCheck,
  Download,
  Pencil,
} from 'lucide-react';

export const DashboardView: React.FC = () => {
  const {
    user,
    sculptures,
    watchlist,
    toggleWatchlist,
    setSelectedSculpture,
    setEditingSculpture,
    setIsListWorkModalOpen,
    setIsAuthModalOpen,
    setAuthStep,
    isAdminMode,
  } = useAuction();

  const [activeTab, setActiveTab] = useState<'my-bids' | 'watchlist' | 'my-listings' | 'won'>('my-bids');

  if (!user) {
    return (
      <div className="max-w-3xl mx-auto py-20 px-4 text-center">
        <div className="w-16 h-16 mx-auto rounded-2xl bg-gray-100 border border-gray-300 flex items-center justify-center text-black mb-4 shadow-sm">
          <Gavel className="w-8 h-8" />
        </div>
        <h2 className="text-3xl font-bold text-gray-950 font-serif mb-2">
          Collector & Artist Dashboard
        </h2>
        <p className="text-gray-600 max-w-md mx-auto mb-6 text-sm">
          Sign in to track your active bids, monitor watchlist lots, and manage contemporary sculpture consignments.
        </p>
        <button
          onClick={() => {
            setAuthStep('signin');
            setIsAuthModalOpen(true);
          }}
          className="px-6 py-2.5 rounded-lg bg-black hover:bg-neutral-800 text-white text-sm font-semibold transition-colors cursor-pointer shadow-sm"
        >
          Sign in to view Dashboard
        </button>
      </div>
    );
  }

  // Derived user statistics
  const userBidSculptures = sculptures.filter((s) =>
    s.bids.some((b) => b.bidderId === user.id)
  );

  const watchlistedSculptures = sculptures.filter((s) => watchlist.includes(s.id));
  const myListedSculptures = sculptures.filter((s) => s.sellerId === user.id);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-in fade-in duration-300 bg-white">
      {/* Collector Profile Header */}
      <div className="bg-white border border-gray-200 rounded-2xl p-6 mb-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-sm">
        <div className="flex items-center space-x-4">
          <img
            src={user.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'}
            alt={user.name}
            className="w-16 h-16 rounded-full object-cover border-2 border-black"
          />
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-2xl font-bold text-gray-950 font-serif">{user.name}</h1>
              <span className="px-2 py-0.5 rounded-md bg-gray-100 text-gray-800 text-xs font-semibold uppercase tracking-wider border border-gray-200">
                {user.role}
              </span>
            </div>
            <p className="text-xs text-gray-500 mt-0.5">{user.email}</p>
            {user.organization && (
              <p className="text-xs text-gray-500 mt-1 flex items-center space-x-1">
                <span>Affiliation:</span>
                <span className="text-gray-900 font-medium">{user.organization}</span>
              </p>
            )}
          </div>
        </div>

        {/* Dashboard quick metric badges */}
        <div className="flex items-center space-x-3 w-full md:w-auto">
          <div className="px-4 py-2.5 bg-gray-50 rounded-xl border border-gray-200 text-center flex-1 md:flex-none">
            <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider block">
              Active Lots Bid
            </span>
            <span className="text-xl font-bold text-gray-950 font-serif">
              {userBidSculptures.length}
            </span>
          </div>

          <div className="px-4 py-2.5 bg-gray-50 rounded-xl border border-gray-200 text-center flex-1 md:flex-none">
            <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider block">
              Saved Watchlist
            </span>
            <span className="text-xl font-bold text-gray-950 font-serif">
              {watchlistedSculptures.length}
            </span>
          </div>

          <button
            onClick={() => setIsListWorkModalOpen(true)}
            className="px-4 py-2.5 bg-black hover:bg-neutral-800 text-white rounded-xl text-xs font-bold flex items-center space-x-1.5 transition-all shadow-sm cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>List Work</span>
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center space-x-2 border-b border-gray-200 mb-6 overflow-x-auto pb-1">
        <button
          onClick={() => setActiveTab('my-bids')}
          className={`px-4 py-2 text-sm font-semibold rounded-t-lg transition-colors cursor-pointer border-b-2 flex items-center space-x-2 ${
            activeTab === 'my-bids'
              ? 'border-black text-gray-950 bg-gray-50 font-bold'
              : 'border-transparent text-gray-500 hover:text-gray-800'
          }`}
        >
          <Gavel className="w-4 h-4 text-black" />
          <span>My Active Bids ({userBidSculptures.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('watchlist')}
          className={`px-4 py-2 text-sm font-semibold rounded-t-lg transition-colors cursor-pointer border-b-2 flex items-center space-x-2 ${
            activeTab === 'watchlist'
              ? 'border-black text-gray-950 bg-gray-50 font-bold'
              : 'border-transparent text-gray-500 hover:text-gray-800'
          }`}
        >
          <Heart className="w-4 h-4 text-rose-500" />
          <span>Watchlist ({watchlistedSculptures.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('my-listings')}
          className={`px-4 py-2 text-sm font-semibold rounded-t-lg transition-colors cursor-pointer border-b-2 flex items-center space-x-2 ${
            activeTab === 'my-listings'
              ? 'border-black text-gray-950 bg-gray-50 font-bold'
              : 'border-transparent text-gray-500 hover:text-gray-800'
          }`}
        >
          <Layers className="w-4 h-4 text-gray-700" />
          <span>My Consignments ({myListedSculptures.length})</span>
        </button>
      </div>

      {/* TAB 1: My Active Bids */}
      {activeTab === 'my-bids' && (
        <div>
          {userBidSculptures.length === 0 ? (
            <div className="p-12 text-center bg-gray-50 rounded-2xl border border-gray-200">
              <Gavel className="w-10 h-10 text-gray-400 mx-auto mb-3" />
              <h3 className="text-lg font-bold text-gray-950 font-serif">No Active Bids</h3>
              <p className="text-xs text-gray-500 mt-1 max-w-sm mx-auto mb-4">
                Explore the live contemporary sculpture collection and place your first bid.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {userBidSculptures.map((s) => {
                const userLatestBid = s.bids.find((b) => b.bidderId === user.id);
                const isLeading = s.bids.length > 0 && s.bids[0].bidderId === user.id;
                const timeRemaining = calculateTimeRemaining(s.endTime);

                return (
                  <div
                    key={s.id}
                    className={`p-4 rounded-xl border flex gap-4 transition-all bg-white shadow-sm ${
                      isLeading
                        ? 'border-emerald-300'
                        : 'border-gray-200 hover:border-gray-400'
                    }`}
                  >
                    <img
                      src={s.imageUrl}
                      alt={s.title}
                      className="w-24 h-24 rounded-lg object-cover flex-shrink-0 bg-gray-100 border border-gray-200"
                    />

                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-gray-600 font-semibold">{s.category}</span>
                          <span className="text-[11px] text-gray-500 font-mono flex items-center space-x-1">
                            <Clock className="w-3 h-3" />
                            <span>{timeRemaining.formattedShort}</span>
                          </span>
                        </div>
                        <h4 className="text-base font-bold text-gray-950 font-serif">{s.title}</h4>
                        <p className="text-xs text-gray-500">{s.artist}</p>
                      </div>

                      <div className="pt-2 border-t border-gray-100 flex items-center justify-between">
                        <div>
                          <span className="text-[10px] text-gray-400 block uppercase">
                            Your Bid / Current
                          </span>
                          <div className="flex items-center space-x-2">
                            <span className="text-xs font-semibold text-gray-600">
                              {formatCurrency(userLatestBid?.amount || 0)}
                            </span>
                            <span className="text-xs text-gray-400">/</span>
                            <span className="text-sm font-bold text-gray-950 font-serif">
                              {formatCurrency(s.currentBid)}
                            </span>
                          </div>
                        </div>

                        <div>
                          {isLeading ? (
                            <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-300 shadow-sm">
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              <span>Leading</span>
                            </span>
                          ) : (
                            <button
                              onClick={() => setSelectedSculpture(s)}
                              className="px-3 py-1 rounded-md bg-black hover:bg-neutral-800 text-white text-xs font-bold transition-colors cursor-pointer shadow-sm"
                            >
                              Re-Bid
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: Watchlist */}
      {activeTab === 'watchlist' && (
        <div>
          {watchlistedSculptures.length === 0 ? (
            <div className="p-12 text-center bg-gray-50 rounded-2xl border border-gray-200">
              <Heart className="w-10 h-10 text-gray-400 mx-auto mb-3" />
              <h3 className="text-lg font-bold text-gray-950 font-serif">Watchlist is Empty</h3>
              <p className="text-xs text-gray-500 mt-1 max-w-sm mx-auto">
                Click the heart icon on any sculpture lot to monitor its countdown and live bid activity.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {watchlistedSculptures.map((s) => (
                <div
                  key={s.id}
                  onClick={() => setSelectedSculpture(s)}
                  className="bg-white border border-gray-200 hover:border-gray-400 rounded-xl overflow-hidden cursor-pointer group transition-all shadow-sm"
                >
                  <div className="aspect-[4/3] relative bg-gray-100">
                    <img src={s.imageUrl} alt={s.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute top-2 right-2 px-2 py-0.5 rounded bg-white/90 text-xs text-gray-900 border border-gray-200 backdrop-blur-sm shadow-sm font-semibold">
                      {calculateTimeRemaining(s.endTime).formattedShort}
                    </div>
                  </div>
                  <div className="p-4 flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-gray-950 font-serif">{s.title}</h4>
                      <p className="text-xs text-gray-500">{s.artist}</p>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] text-gray-400 block uppercase">Current</span>
                      <span className="font-bold text-gray-950 font-serif">{formatCurrency(s.currentBid)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 3: My Consignments */}
      {activeTab === 'my-listings' && (
        <div>
          {myListedSculptures.length === 0 ? (
            <div className="p-12 text-center bg-gray-50 rounded-2xl border border-gray-200">
              <Layers className="w-10 h-10 text-gray-400 mx-auto mb-3" />
              <h3 className="text-lg font-bold text-gray-950 font-serif">No Consigned Works Yet</h3>
              <p className="text-xs text-gray-500 mt-1 max-w-sm mx-auto mb-4">
                Are you a Creatives Garage resident artist? Submit your original sculpture to open a curated live auction.
              </p>
              <button
                onClick={() => setIsListWorkModalOpen(true)}
                className="px-5 py-2 rounded-lg bg-black hover:bg-neutral-800 text-white text-xs font-bold transition-colors cursor-pointer shadow-sm"
              >
                + List Contemporary Sculpture
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {myListedSculptures.map((s) => (
                <div
                  key={s.id}
                  onClick={() => setSelectedSculpture(s)}
                  className="p-4 bg-white border border-gray-200 hover:border-gray-400 rounded-xl flex gap-4 cursor-pointer shadow-sm"
                >
                  <img src={s.imageUrl} alt={s.title} className="w-24 h-24 rounded-lg object-cover bg-gray-100 border border-gray-200" />
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-600 font-semibold">{s.category}</span>
                        <div className="flex items-center space-x-2">
                          <span className="text-xs font-mono text-emerald-600 font-semibold">{s.bidCount} bids</span>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setEditingSculpture(s);
                            }}
                            className="p-1 rounded bg-black hover:bg-neutral-800 text-white text-[10px] font-bold flex items-center space-x-1 cursor-pointer"
                            title="Edit sculpture info"
                          >
                            <Pencil className="w-3 h-3" />
                            <span>Edit</span>
                          </button>
                        </div>
                      </div>
                      <h4 className="font-bold text-gray-950 font-serif">{s.title}</h4>
                      <p className="text-xs text-gray-500">{s.medium}</p>
                    </div>
                    <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-xs">
                      <span className="text-gray-500">Top Offer:</span>
                      <span className="font-bold text-gray-950 font-serif text-sm">{formatCurrency(s.currentBid)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
