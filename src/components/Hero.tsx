import React from 'react';
import { Gavel, ArrowRight, Sparkles, ShieldCheck, Clock, Layers } from 'lucide-react';
import { useAuction } from '../context/AuctionContext';

export const Hero: React.FC = () => {
  const { sculptures } = useAuction();

  const scrollToAuctions = () => {
    const el = document.getElementById('live-auctions-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const activeLotsCount = sculptures.filter((s) => s.status !== 'sold').length;

  return (
    <div className="relative pt-12 pb-16 md:pt-20 md:pb-24 overflow-hidden border-b border-gray-200 bg-white">
      {/* Subtle atmospheric wash */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-gradient-to-b from-gray-100 via-gray-50 to-transparent blur-3xl pointer-events-none -z-10 rounded-full" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
        {/* Centered Hero Icon Badge */}
        <div className="inline-flex items-center justify-center mb-6">
          <div className="w-14 h-14 rounded-full bg-gray-100 border border-gray-300 flex items-center justify-center text-black shadow-sm group transition-transform hover:scale-110">
            <Gavel className="w-6 h-6 transform -rotate-12" />
          </div>
        </div>

        {/* Main Headline */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-gray-950 font-serif mb-6 leading-[1.15]">
          Sculptures worth bidding on
        </h1>

        {/* Subtitle description */}
        <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto mb-9 font-normal leading-relaxed">
          A curated auction house for contemporary sculpture. Bid on original works, track live auctions, and connect with artists and collectors.
        </p>

        {/* CTA Button */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            id="hero-browse-auctions-btn"
            onClick={scrollToAuctions}
            className="w-full sm:w-auto px-8 py-3.5 rounded-lg text-sm font-semibold bg-black hover:bg-neutral-800 text-white flex items-center justify-center space-x-2 shadow-md hover:shadow-lg transition-all transform active:scale-98 cursor-pointer"
          >
            <span>Browse auctions</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Curated Trust Metrics */}
        <div className="mt-14 pt-8 border-t border-gray-200 grid grid-cols-2 md:grid-cols-4 gap-4 text-left">
          <div className="px-4 py-3 bg-gray-50 rounded-xl border border-gray-200">
            <div className="flex items-center space-x-2 text-black mb-1">
              <Layers className="w-3.5 h-3.5" />
              <span className="text-xs font-semibold text-gray-600">Live Lots</span>
            </div>
            <p className="text-xl font-bold text-gray-950 font-serif">{activeLotsCount} Active</p>
          </div>

          <div className="px-4 py-3 bg-gray-50 rounded-xl border border-gray-200">
            <div className="flex items-center space-x-2 text-emerald-600 mb-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span className="text-xs font-semibold text-gray-600">Provenance</span>
            </div>
            <p className="text-xl font-bold text-gray-950 font-serif">100% Verified</p>
          </div>

          <div className="px-4 py-3 bg-gray-50 rounded-xl border border-gray-200">
            <div className="flex items-center space-x-2 text-gray-800 mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span className="text-xs font-semibold text-gray-600">Curation</span>
            </div>
            <p className="text-xl font-bold text-gray-950 font-serif">Creatives Garage</p>
          </div>

          <div className="px-4 py-3 bg-gray-50 rounded-xl border border-gray-200">
            <div className="flex items-center space-x-2 text-sky-600 mb-1">
              <Clock className="w-3.5 h-3.5" />
              <span className="text-xs font-semibold text-gray-600">Bidding</span>
            </div>
            <p className="text-xl font-bold text-gray-950 font-serif">Real-time Timers</p>
          </div>
        </div>
      </div>
    </div>
  );
};
