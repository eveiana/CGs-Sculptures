import React, { useMemo } from 'react';
import { AuctionProvider, useAuction } from './context/AuctionContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AuctionCard } from './components/AuctionCard';
import { SculptureModal } from './components/SculptureModal';
import { EditSculptureModal } from './components/EditSculptureModal';
import { AuthModal } from './components/AuthModal';
import { ListWorkModal } from './components/ListWorkModal';
import { DashboardView } from './components/DashboardView';
import { ToastContainer } from './components/ToastContainer';
import { FilterCategory, SortOption } from './types';
import { Search, SlidersHorizontal, Sparkles, Shield, HeartHandshake, Compass } from 'lucide-react';

const CATEGORIES: FilterCategory[] = [
  'All',
  'Terracotta & Clay',
  'Ceramic & Mixed',
  'Bronze',
  'Wood',
  'Glass',
  'Marble & Stone',
  'Metal',
  'Kinetic',
];

const MainContent: React.FC = () => {
  const {
    sculptures,
    activeView,
    selectedSculpture,
    setSelectedSculpture,
    filterCategory,
    setFilterCategory,
    searchQuery,
    setSearchQuery,
    sortBy,
    setSortBy,
  } = useAuction();

  // Filter and sort logic
  const filteredSculptures = useMemo(() => {
    return sculptures
      .filter((item) => {
        const matchesCategory =
          filterCategory === 'All' || item.category === filterCategory;
        const matchesSearch =
          !searchQuery.trim() ||
          item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.artist.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.medium.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.description.toLowerCase().includes(searchQuery.toLowerCase());

        return matchesCategory && matchesSearch;
      })
      .sort((a, b) => {
        if (sortBy === 'ending-soon') {
          return new Date(a.endTime).getTime() - new Date(b.endTime).getTime();
        }
        if (sortBy === 'bid-high') {
          return b.currentBid - a.currentBid;
        }
        if (sortBy === 'bid-low') {
          return a.currentBid - b.currentBid;
        }
        if (sortBy === 'most-active') {
          return b.bidCount - a.bidCount;
        }
        if (sortBy === 'newest') {
          return b.year - a.year;
        }
        return 0;
      });
  }, [sculptures, filterCategory, searchQuery, sortBy]);

  return (
    <div className="min-h-screen bg-white text-gray-900 flex flex-col">
      <Navbar />

      <main className="flex-1">
        {activeView === 'dashboard' ? (
          <DashboardView />
        ) : (
          <>
            {/* Hero Section */}
            <Hero />

            {/* WATU Clay Sculptures Special Curatorial Feature */}
            <section className="bg-gray-50 border-b border-gray-200 py-10">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-8 lg:p-10 shadow-sm relative overflow-hidden">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                    <div className="flex-1 space-y-3 max-w-3xl">
                      <div className="flex items-center space-x-3">
                        <span className="px-3 py-1 bg-gray-100 text-gray-900 border border-gray-300 rounded-full text-xs font-bold uppercase tracking-wider">
                          Special Curatorial Feature
                        </span>
                        <span className="text-xs text-gray-500 font-serif italic">
                          by Ithayu · ithayu.me/watu
                        </span>
                      </div>
                      
                      <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-950 font-serif tracking-tight">
                        WATU: Clay Sculptures Collection
                      </h2>
                      
                      <p className="text-sm text-gray-600 leading-relaxed font-sans">
                        "In March 2025, I took a much-needed break from Creatives Garage to rest and recharge. During that time, I enrolled in a pottery class and by the time I walked out, I was convinced I could sculpt anything... Watu is a captivating body of work that explores the beauty and fragility of human existence through the raw, grounding medium of clay."
                      </p>
                      
                      <div className="flex items-center space-x-4 pt-2 text-xs text-gray-500">
                        <span>Featuring: <strong className="text-gray-900 font-medium">Boss-Bori</strong>, <strong className="text-gray-900 font-medium">Wacuka</strong>, <strong className="text-gray-900 font-medium">Akinyi</strong>, <strong className="text-gray-900 font-medium">Morio</strong>, & <strong className="text-gray-900 font-medium">Nyanduse</strong></span>
                      </div>
                    </div>

                    <div className="flex-shrink-0 flex items-center gap-3">
                      <button
                        onClick={() => setFilterCategory('Terracotta & Clay')}
                        className="px-5 py-3 rounded-xl bg-black hover:bg-neutral-800 text-white text-xs font-bold tracking-wide uppercase shadow-sm transition-all cursor-pointer"
                      >
                        Explore WATU Sculptures
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Live Auctions Section */}
            <section id="live-auctions-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
              {/* Section Header & Subtitle */}
              <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
                <div>
                  <h2 className="text-3xl sm:text-4xl font-bold text-gray-950 font-serif tracking-tight">
                    Live auctions
                  </h2>
                  <p className="text-sm text-gray-500 mt-1 font-sans">
                    {filteredSculptures.length} sculpture{filteredSculptures.length === 1 ? '' : 's'} open for bidding
                  </p>
                </div>

                {/* Search & Sort Controls */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  {/* Search Bar */}
                  <div className="relative min-w-[240px]">
                    <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search title, artist, medium..."
                      className="w-full pl-9 pr-3 py-2 bg-white border border-gray-300 rounded-lg text-xs text-gray-900 placeholder-gray-400 focus:outline-none focus:border-black transition-colors"
                    />
                  </div>

                  {/* Sort By Dropdown */}
                  <div className="relative">
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value as SortOption)}
                      className="w-full sm:w-auto px-3 py-2 bg-white border border-gray-300 rounded-lg text-xs text-gray-800 focus:outline-none focus:border-black cursor-pointer"
                    >
                      <option value="ending-soon">Ending Soonest</option>
                      <option value="most-active">Most Active</option>
                      <option value="bid-high">Highest Bid</option>
                      <option value="bid-low">Lowest Bid</option>
                      <option value="newest">Newest Creation</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Category Filter Pills */}
              <div className="flex items-center space-x-2 overflow-x-auto pb-4 mb-6 scrollbar-none">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setFilterCategory(cat)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                      filterCategory === cat
                        ? 'bg-black text-white shadow-sm'
                        : 'bg-white text-gray-600 hover:text-black hover:bg-gray-50 border border-gray-200'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* 3-Column Sculpture Cards Grid */}
              {filteredSculptures.length === 0 ? (
                <div className="py-20 text-center bg-gray-50 rounded-2xl border border-gray-200 my-4">
                  <p className="text-base text-gray-700 font-serif">No sculptures found matching your criteria.</p>
                  <button
                    onClick={() => {
                      setFilterCategory('All');
                      setSearchQuery('');
                    }}
                    className="mt-3 text-xs text-black underline font-semibold cursor-pointer"
                  >
                    Clear all filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredSculptures.map((sculpture) => (
                    <AuctionCard
                      key={sculpture.id}
                      sculpture={sculpture}
                      onSelect={(s) => setSelectedSculpture(s)}
                    />
                  ))}
                </div>
              )}
            </section>

            {/* Creatives Garage Curatorial Spotlight */}
            <section className="border-t border-gray-200 bg-gray-50 py-16">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
                  <div className="lg:col-span-2">
                    <span className="text-xs font-bold text-gray-500 uppercase tracking-widest block mb-2">
                      Creatives Garage Partnership
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-bold text-gray-950 font-serif tracking-tight mb-3">
                      Empowering African and global contemporary sculptors
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed max-w-2xl">
                      We work closely with the Creatives Garage collective in Nairobi and international artist residencies to provide transparent, verifiable provenance and primary-market auction access to collectors worldwide.
                    </p>
                  </div>

                  <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-xl bg-gray-100 text-black border border-gray-200 flex items-center justify-center font-bold">
                        CG
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-gray-900">Creatives Garage Verified</h4>
                        <p className="text-xs text-gray-500">Authenticity & Direct Studio Provenance</p>
                      </div>
                    </div>
                    <p className="text-xs text-gray-600 leading-normal border-t border-gray-100 pt-3">
                      Every sculpture includes a signed certificate of authenticity and recorded chain of ownership.
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white py-12 text-xs text-gray-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center space-x-3">
            <div className="w-6 h-6 rounded-md bg-black flex items-center justify-center text-white text-xs font-bold font-serif">
              CG
            </div>
            <span className="text-gray-700 font-medium">Creatives Garage — Curated Sculpture Auction House</span>
          </div>

          <div className="flex items-center space-x-6 text-gray-500">
            <span>Curated by Creatives Garage</span>
            <span>•</span>
            <span>Terms of Auction</span>
            <span>•</span>
            <span>Collector Escrow</span>
          </div>

          <p className="text-gray-400">
            © {new Date().getFullYear()} Creatives Garage. All rights reserved.
          </p>
        </div>
      </footer>

      {/* Modals & Portals */}
      <SculptureModal
        sculpture={selectedSculpture}
        onClose={() => setSelectedSculpture(null)}
      />
      <EditSculptureModal />
      <AuthModal />
      <ListWorkModal />
      <ToastContainer />
    </div>
  );
};

export default function App() {
  return (
    <AuctionProvider>
      <MainContent />
    </AuctionProvider>
  );
}
