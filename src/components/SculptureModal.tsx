import React, { useState, useEffect } from 'react';
import { Sculpture, Bid } from '../types';
import { calculateTimeRemaining, formatCurrency, getNextMinBid, TimeRemaining } from '../utils/helpers';
import { useAuction } from '../context/AuctionContext';
import {
  X,
  Heart,
  Gavel,
  ShieldCheck,
  Clock,
  ArrowRight,
  TrendingUp,
  Share2,
  Award,
  Sparkles,
  Info,
  CheckCircle2,
  User as UserIcon,
  Pencil,
} from 'lucide-react';

interface SculptureModalProps {
  sculpture: Sculpture | null;
  onClose: () => void;
}

export const SculptureModal: React.FC<SculptureModalProps> = ({ sculpture, onClose }) => {
  const {
    user,
    placeBid,
    toggleWatchlist,
    isWatchlisted,
    setIsAuthModalOpen,
    setAuthStep,
    simulateLiveRoomBid,
    isAdminMode,
    setEditingSculpture,
  } = useAuction();

  if (!sculpture) return null;

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [customBidAmount, setCustomBidAmount] = useState<number>(() => getNextMinBid(sculpture.currentBid));
  const [bidError, setBidError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'bidding' | 'details' | 'history'>('bidding');
  const [time, setTime] = useState<TimeRemaining>(() => calculateTimeRemaining(sculpture.endTime));
  const [copiedLink, setCopiedLink] = useState(false);

  const minNextBid = getNextMinBid(sculpture.currentBid);

  // Sync customBidAmount when sculpture currentBid updates
  useEffect(() => {
    setCustomBidAmount(getNextMinBid(sculpture.currentBid));
  }, [sculpture.currentBid]);

  // Live timer tick
  useEffect(() => {
    const interval = setInterval(() => {
      setTime(calculateTimeRemaining(sculpture.endTime));
    }, 1000);
    return () => clearInterval(interval);
  }, [sculpture.endTime]);

  const handleQuickAdd = (increment: number) => {
    setCustomBidAmount((prev) => Math.max(minNextBid, sculpture.currentBid + increment));
    setBidError(null);
  };

  const handleBidSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      setAuthStep('signin');
      setIsAuthModalOpen(true);
      return;
    }

    if (customBidAmount <= sculpture.currentBid) {
      setBidError(`Bid must be greater than current bid (${formatCurrency(sculpture.currentBid)})`);
      return;
    }

    const res = placeBid(sculpture.id, customBidAmount);
    if (!res.success) {
      setBidError(res.message);
    } else {
      setBidError(null);
    }
  };

  const isSaved = isWatchlisted(sculpture.id);
  const images = sculpture.galleryImages?.length > 0 ? sculpture.galleryImages : [sculpture.imageUrl];

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  const isUserLeading = user && sculpture.bids.length > 0 && sculpture.bids[0].bidderId === user.id;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-black/60 backdrop-blur-sm overflow-y-auto">
      {/* Backdrop */}
      <div className="fixed inset-0" onClick={onClose} />

      <div className="relative w-full max-w-5xl bg-white border border-gray-200 rounded-2xl shadow-2xl overflow-hidden z-10 my-auto max-h-[92vh] flex flex-col md:flex-row">
        {/* Close Button */}
        <button
          id="modal-close-btn"
          onClick={onClose}
          className="absolute top-4 right-4 z-30 p-2 text-gray-600 hover:text-black bg-white/90 hover:bg-white border border-gray-200 rounded-full transition-colors cursor-pointer shadow-sm"
        >
          <X className="w-4 h-4" />
        </button>

        {/* LEFT COLUMN: Large Image Gallery */}
        <div className="w-full md:w-1/2 bg-gray-50 p-4 sm:p-6 flex flex-col justify-between border-b md:border-b-0 md:border-r border-gray-200">
          <div>
            {/* Main Stage Image */}
            <div className="relative aspect-square w-full rounded-xl overflow-hidden bg-white border border-gray-200 shadow-sm mb-4">
              <img
                src={images[activeImageIndex] || sculpture.imageUrl}
                alt={sculpture.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center transition-all duration-500"
              />

              {/* Status / Category tag */}
              <div className="absolute top-3 left-3 flex items-center space-x-2">
                <span className="px-2.5 py-1 rounded-md bg-white/90 backdrop-blur-md text-xs font-semibold text-gray-900 border border-gray-200 shadow-sm">
                  {sculpture.category}
                </span>
                {isUserLeading && (
                  <span className="px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-300 text-xs font-bold shadow-sm">
                    You're Leading
                  </span>
                )}
              </div>

              {/* Watchlist, Share & Admin Edit floating actions */}
              <div className="absolute top-3 right-3 flex items-center space-x-2">
                {isAdminMode && (
                  <button
                    id="modal-admin-edit-btn"
                    onClick={() => {
                      setEditingSculpture(sculpture);
                    }}
                    className="p-2 rounded-full bg-black hover:bg-neutral-800 text-white shadow-md transition-transform hover:scale-105 flex items-center space-x-1 cursor-pointer"
                    title="Admin: Edit Sculpture Info & Photos"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                    <span className="text-xs font-bold px-1 hidden sm:inline">Edit Lot</span>
                  </button>
                )}
                <button
                  id="modal-share-btn"
                  onClick={handleShare}
                  className="p-2 rounded-full bg-white/90 hover:bg-white text-gray-700 hover:text-black border border-gray-200 transition-colors cursor-pointer shadow-sm"
                  title="Copy link"
                >
                  <Share2 className="w-3.5 h-3.5" />
                </button>
                <button
                  id="modal-watch-btn"
                  onClick={() => toggleWatchlist(sculpture.id)}
                  className={`p-2 rounded-full transition-colors cursor-pointer ${
                    isSaved
                      ? 'bg-black text-white shadow-md'
                      : 'bg-white/90 text-gray-700 hover:text-black hover:bg-white border border-gray-200 shadow-sm'
                  }`}
                  title={isSaved ? 'Remove from Watchlist' : 'Add to Watchlist'}
                >
                  <Heart className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
                </button>
              </div>

              {copiedLink && (
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-emerald-700 text-white text-xs rounded-full border border-emerald-500 shadow-md">
                  Link copied to clipboard!
                </div>
              )}
            </div>

            {/* Thumbnail selector */}
            {images.length > 1 && (
              <div className="flex items-center space-x-2 overflow-x-auto pb-2">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`w-16 h-16 rounded-lg overflow-hidden border-2 flex-shrink-0 transition-all cursor-pointer ${
                      activeImageIndex === idx
                        ? 'border-black ring-2 ring-black/20 scale-102'
                        : 'border-gray-300 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt={`View ${idx + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Authenticity Certificate pill at bottom of image column */}
          <div className="mt-4 pt-3 border-t border-gray-200 flex items-center justify-between text-xs text-gray-500">
            <div className="flex items-center space-x-1.5 text-emerald-600 font-medium">
              <ShieldCheck className="w-4 h-4" />
              <span>Verified Lot #{sculpture.id.replace('sculpture-', 'LOT-')}</span>
            </div>
            <span className="text-[11px] text-gray-500 font-mono">
              {sculpture.authenticityCertificate.split(' ')[0]}
            </span>
          </div>
        </div>

        {/* RIGHT COLUMN: Interactive Bidding & Provenance Console */}
        <div className="w-full md:w-1/2 p-5 sm:p-7 flex flex-col justify-between overflow-y-auto bg-white">
          <div>
            {/* Header info */}
            <div className="mb-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  {sculpture.sellerOrg || 'Creatives Garage Auction'}
                </span>
                <span className="text-xs text-gray-500 font-mono">
                  {sculpture.year} Collection
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-950 font-serif tracking-tight mt-1 mb-0.5">
                {sculpture.title}
              </h2>
              <p className="text-sm text-gray-600 font-medium">
                By <span className="text-gray-950 font-semibold">{sculpture.artist}</span>
              </p>
            </div>

            {/* Countdown Banner */}
            <div className="p-3.5 rounded-xl bg-gray-50 border border-gray-200 mb-5 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4 text-gray-700" />
                <span className="text-xs font-medium text-gray-700">Time Remaining:</span>
              </div>
              <div className="flex items-center space-x-1.5 font-mono text-sm font-bold text-gray-900">
                <span className="bg-white px-2 py-0.5 rounded border border-gray-300 text-black">
                  {String(time.days).padStart(2, '0')}d
                </span>
                <span>:</span>
                <span className="bg-white px-2 py-0.5 rounded border border-gray-300">
                  {String(time.hours).padStart(2, '0')}h
                </span>
                <span>:</span>
                <span className="bg-white px-2 py-0.5 rounded border border-gray-300">
                  {String(time.minutes).padStart(2, '0')}m
                </span>
                <span>:</span>
                <span className="bg-white px-2 py-0.5 rounded border border-gray-300 text-gray-600">
                  {String(time.seconds).padStart(2, '0')}s
                </span>
              </div>
            </div>

            {/* Tab navigation for Lot details */}
            <div className="flex border-b border-gray-200 mb-4">
              <button
                onClick={() => setActiveTab('bidding')}
                className={`pb-2 px-3 text-xs sm:text-sm font-semibold border-b-2 transition-colors cursor-pointer ${
                  activeTab === 'bidding'
                    ? 'border-black text-gray-950'
                    : 'border-transparent text-gray-500 hover:text-gray-800'
                }`}
              >
                Place Bid ({sculpture.bidCount})
              </button>
              <button
                onClick={() => setActiveTab('details')}
                className={`pb-2 px-3 text-xs sm:text-sm font-semibold border-b-2 transition-colors cursor-pointer ${
                  activeTab === 'details'
                    ? 'border-black text-gray-950'
                    : 'border-transparent text-gray-500 hover:text-gray-800'
                }`}
              >
                Artwork Details & Bio
              </button>
              <button
                onClick={() => setActiveTab('history')}
                className={`pb-2 px-3 text-xs sm:text-sm font-semibold border-b-2 transition-colors cursor-pointer ${
                  activeTab === 'history'
                    ? 'border-black text-gray-950'
                    : 'border-transparent text-gray-500 hover:text-gray-800'
                }`}
              >
                Bid History ({sculpture.bids.length})
              </button>
            </div>

            {/* TAB CONTENT 1: Interactive Bidding */}
            {activeTab === 'bidding' && (
              <div className="space-y-4">
                {/* Price metrics grid */}
                <div className="grid grid-cols-2 gap-3 p-3.5 bg-gray-50 rounded-xl border border-gray-200">
                  <div>
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-gray-500 mb-0.5">
                      Current Bid
                    </span>
                    <span className="text-2xl font-bold text-gray-950 font-serif">
                      {formatCurrency(sculpture.currentBid)}
                    </span>
                    <p className="text-[11px] text-gray-500 mt-0.5">
                      {sculpture.bidCount} total bid{sculpture.bidCount === 1 ? '' : 's'} placed
                    </p>
                  </div>

                  <div>
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-gray-500 mb-0.5">
                      Estimate & Reserve
                    </span>
                    <span className="text-sm font-semibold text-gray-800 block">
                      {sculpture.estimatedValue}
                    </span>
                    <span
                      className={`inline-block mt-1 text-[10px] px-2 py-0.5 rounded font-medium ${
                        sculpture.reserveMet
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-300'
                          : 'bg-amber-50 text-amber-800 border border-amber-300'
                      }`}
                    >
                      {sculpture.reserveMet ? 'Reserve Met' : 'Reserve not yet met'}
                    </span>
                  </div>
                </div>

                {/* Bidding Form */}
                <form onSubmit={handleBidSubmit} className="space-y-3 pt-1">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-semibold text-gray-700">
                      Your Offer (Minimum {formatCurrency(minNextBid)})
                    </label>
                    {user && (
                      <span className="text-[11px] text-gray-500">
                        Authorized as <strong className="text-gray-800">{user.name}</strong>
                      </span>
                    )}
                  </div>

                  {/* Fast increment buttons */}
                  <div className="grid grid-cols-4 gap-2">
                    {[
                      { val: 5000, label: '+5,000' },
                      { val: 10000, label: '+10,000' },
                      { val: 25000, label: '+25,000' },
                      { val: 50000, label: '+50,000' },
                    ].map((inc) => (
                      <button
                        key={inc.val}
                        type="button"
                        onClick={() => handleQuickAdd(inc.val)}
                        className="py-1.5 px-2 rounded-lg bg-gray-100 hover:bg-gray-200 text-xs font-semibold text-gray-800 hover:text-black border border-gray-300 transition-colors cursor-pointer"
                      >
                        +{inc.label}
                      </button>
                    ))}
                  </div>

                  {/* Amount input */}
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500 font-sans font-bold text-xs uppercase tracking-wider">
                      KSh
                    </span>
                    <input
                      type="number"
                      min={minNextBid}
                      step={1000}
                      value={customBidAmount}
                      onChange={(e) => {
                        setCustomBidAmount(Number(e.target.value));
                        setBidError(null);
                      }}
                      className="w-full pl-14 pr-4 py-2.5 bg-white border border-gray-300 rounded-xl text-lg font-bold text-gray-950 focus:outline-none focus:border-black transition-colors"
                    />
                  </div>

                  {bidError && (
                    <p className="text-xs text-rose-600 bg-rose-50 p-2 rounded-lg border border-rose-200">
                      {bidError}
                    </p>
                  )}

                  {/* Submit Button */}
                  <button
                    type="submit"
                    id="place-bid-submit-btn"
                    className="w-full py-3 px-4 rounded-xl bg-black hover:bg-neutral-800 text-white text-sm font-bold tracking-wide flex items-center justify-center space-x-2 shadow-md hover:shadow-lg transition-all transform active:scale-98 cursor-pointer"
                  >
                    <Gavel className="w-4 h-4" />
                    <span>{user ? `Confirm Bid ${formatCurrency(customBidAmount)}` : 'Sign in to Place Bid'}</span>
                  </button>

                  <div className="flex items-center justify-between text-[11px] text-gray-500 pt-1">
                    <span className="flex items-center space-x-1">
                      <ShieldCheck className="w-3 h-3 text-emerald-600" />
                      <span>Legally binding contemporary art auction contract</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => simulateLiveRoomBid(sculpture.id)}
                      className="text-black underline hover:text-gray-700 cursor-pointer font-medium"
                    >
                      Simulate Room Bid
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* TAB CONTENT 2: Detailed Specs & Bio */}
            {activeTab === 'details' && (
              <div className="space-y-4 text-xs text-gray-700">
                <div>
                  <h4 className="font-semibold text-gray-950 mb-1 uppercase tracking-wider text-[11px]">
                    Description & Curation Note
                  </h4>
                  <p className="leading-relaxed text-gray-700">{sculpture.description}</p>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-950 mb-1 uppercase tracking-wider text-[11px]">
                    Artist Biography
                  </h4>
                  <p className="leading-relaxed text-gray-600">{sculpture.artistBio || 'Contemporary resident artist with Creatives Garage.'}</p>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-gray-200">
                  <div className="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
                    <span className="text-gray-500 block text-[10px] uppercase font-bold">Medium / Material</span>
                    <span className="font-semibold text-gray-900">{sculpture.medium}</span>
                  </div>
                  <div className="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
                    <span className="text-gray-500 block text-[10px] uppercase font-bold">Dimensions</span>
                    <span className="font-semibold text-gray-900">{sculpture.dimensions}</span>
                  </div>
                  <div className="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
                    <span className="text-gray-500 block text-[10px] uppercase font-bold">Weight</span>
                    <span className="font-semibold text-gray-900">{sculpture.weight}</span>
                  </div>
                  <div className="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
                    <span className="text-gray-500 block text-[10px] uppercase font-bold">Provenance</span>
                    <span className="font-semibold text-gray-900 truncate block">{sculpture.provenance}</span>
                  </div>
                </div>
              </div>
            )}

            {/* TAB CONTENT 3: Live Bid History */}
            {activeTab === 'history' && (
              <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                {sculpture.bids.length === 0 ? (
                  <p className="text-xs text-gray-500 py-6 text-center">
                    No bids recorded yet. Be the first to open bidding at {formatCurrency(sculpture.startingBid)}!
                  </p>
                ) : (
                  sculpture.bids.map((b, i) => (
                    <div
                      key={b.id || i}
                      className={`p-2.5 rounded-lg flex items-center justify-between text-xs transition-colors ${
                        i === 0
                          ? 'bg-gray-100 border border-gray-400 font-semibold'
                          : 'bg-gray-50 border border-gray-200'
                      }`}
                    >
                      <div className="flex items-center space-x-2.5">
                        <div
                          className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-[10px] ${
                            i === 0 ? 'bg-black text-white' : 'bg-gray-200 text-gray-700'
                          }`}
                        >
                          {b.bidderName ? b.bidderName[0] : 'C'}
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900">
                            {b.bidderName || 'Private Collector'}
                            {user && b.bidderId === user.id && (
                              <span className="ml-1 text-[10px] text-black font-bold">(You)</span>
                            )}
                          </p>
                          <p className="text-[10px] text-gray-500">{b.timestamp}</p>
                        </div>
                      </div>

                      <div className="text-right">
                        <span className={`font-serif font-bold ${i === 0 ? 'text-black text-sm' : 'text-gray-800'}`}>
                          {formatCurrency(b.amount)}
                        </span>
                        {i === 0 && (
                          <span className="block text-[9px] uppercase tracking-wider text-emerald-600 font-bold">
                            Leading Bid
                          </span>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>

          {/* Modal Footer Note */}
          <div className="pt-4 mt-4 border-t border-gray-200 flex items-center justify-between text-xs text-gray-500">
            <span>Curatorial Archive • Creatives Garage</span>
            <span className="font-mono text-gray-600">Escrow Protected</span>
          </div>
        </div>
      </div>
    </div>
  );
};
