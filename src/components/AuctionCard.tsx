import React, { useState, useEffect } from 'react';
import { Sculpture } from '../types';
import { calculateTimeRemaining, formatCurrency, TimeRemaining } from '../utils/helpers';
import { Heart, ArrowUpRight, Flame, Sparkles, Pencil } from 'lucide-react';
import { useAuction } from '../context/AuctionContext';

interface AuctionCardProps {
  sculpture: Sculpture;
  onSelect: (sculpture: Sculpture) => void;
}

export const AuctionCard: React.FC<AuctionCardProps> = ({ sculpture, onSelect }) => {
  const { toggleWatchlist, isWatchlisted, user, isAdminMode, setEditingSculpture } = useAuction();
  const [time, setTime] = useState<TimeRemaining>(() => calculateTimeRemaining(sculpture.endTime));
  const [isImgLoaded, setIsImgLoaded] = useState(false);

  // Update timer every second
  useEffect(() => {
    const timer = setInterval(() => {
      setTime(calculateTimeRemaining(sculpture.endTime));
    }, 1000);
    return () => clearInterval(timer);
  }, [sculpture.endTime]);

  const isSaved = isWatchlisted(sculpture.id);

  // Check if current user is the leading bidder
  const isUserLeading = user && sculpture.bids.length > 0 && sculpture.bids[0].bidderId === user.id;

  return (
    <div
      id={`lot-card-${sculpture.id}`}
      className="group relative bg-white rounded-xl overflow-hidden border border-gray-200 hover:border-gray-400 transition-all duration-300 hover:shadow-lg flex flex-col cursor-pointer"
      onClick={() => onSelect(sculpture)}
    >
      {/* Image Container with Aspect Ratio */}
      <div className="relative aspect-[4/3] w-full bg-gray-100 overflow-hidden">
        {/* Skeleton placeholder while loading */}
        {!isImgLoaded && (
          <div className="absolute inset-0 bg-gray-200 animate-pulse" />
        )}
        
        <img
          src={sculpture.imageUrl}
          alt={sculpture.title}
          referrerPolicy="no-referrer"
          loading="lazy"
          onLoad={() => setIsImgLoaded(true)}
          className={`w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105 ${
            isImgLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Subtle Vignette Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10 pointer-events-none opacity-60" />

        {/* Top Right Floating Countdown Badge & Admin Edit Button */}
        <div className="absolute top-3 right-3 z-10 flex items-center space-x-2">
          {isAdminMode && (
            <button
              id={`btn-edit-lot-${sculpture.id}`}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setEditingSculpture(sculpture);
              }}
              className="p-1.5 rounded-md bg-black hover:bg-neutral-800 text-white text-xs font-semibold shadow-md transition-transform hover:scale-105 flex items-center space-x-1 cursor-pointer"
              title="Admin: Edit Sculpture Info & Photos"
            >
              <Pencil className="w-3.5 h-3.5" />
              <span className="text-[11px] font-bold pr-1">Edit</span>
            </button>
          )}

          <div className="px-2.5 py-1 rounded-md bg-white/90 backdrop-blur-md border border-gray-200 text-gray-900 text-xs font-semibold tracking-wide flex items-center space-x-1.5 shadow-sm">
            {time.days === 0 && !time.isEnded && (
              <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-ping" />
            )}
            <span className={time.days === 0 ? 'text-rose-600' : 'text-gray-800'}>
              {time.formattedShort}
            </span>
          </div>
        </div>

        {/* Top Left Watchlist & Badges */}
        <div className="absolute top-3 left-3 z-10 flex items-center space-x-2">
          <button
            id={`btn-watch-${sculpture.id}`}
            onClick={(e) => {
              e.stopPropagation();
              toggleWatchlist(sculpture.id);
            }}
            className={`p-2 rounded-full backdrop-blur-md transition-all cursor-pointer ${
              isSaved
                ? 'bg-black text-white shadow-md'
                : 'bg-white/85 text-gray-700 hover:text-black hover:bg-white border border-gray-200 shadow-sm'
            }`}
            title={isSaved ? 'Remove from Watchlist' : 'Save to Watchlist'}
          >
            <Heart className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
          </button>

          {isUserLeading && (
            <span className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-300 text-[10px] font-bold tracking-wider uppercase shadow-sm">
              Leading Bid
            </span>
          )}
        </div>

        {/* Medium Pill on bottom-left of image */}
        <div className="absolute bottom-3 left-3 z-10">
          <span className="text-[11px] font-medium text-gray-800 bg-white/90 px-2 py-0.5 rounded backdrop-blur-sm border border-gray-200 shadow-sm">
            {sculpture.category}
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Title in Serif Display */}
          <h3 className="text-xl font-bold text-gray-950 font-serif tracking-tight group-hover:text-black transition-colors line-clamp-1 mb-1">
            {sculpture.title}
          </h3>

          {/* Artist & Year */}
          <p className="text-sm text-gray-500 font-normal mb-4">
            {sculpture.artist}, {sculpture.year}
          </p>
        </div>

        {/* Bottom Bid Info Bar */}
        <div className="pt-3 border-t border-gray-100 flex items-end justify-between">
          <div>
            <span className="block text-[10px] font-bold tracking-widest text-gray-400 uppercase mb-0.5">
              CURRENT BID
            </span>
            <span className="text-lg sm:text-xl font-bold text-gray-950 font-serif tracking-tight">
              {formatCurrency(sculpture.currentBid)}
            </span>
          </div>

          <div className="flex items-center space-x-1 text-sm font-semibold text-black group-hover:translate-x-1 transition-transform">
            <span>Bid now</span>
            <ArrowUpRight className="w-4 h-4" />
          </div>
        </div>
      </div>
    </div>
  );
};
