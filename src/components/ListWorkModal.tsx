import React, { useState } from 'react';
import { useAuction } from '../context/AuctionContext';
import { Sculpture, FilterCategory } from '../types';
import { X, Upload, Sparkles, Plus, Image as ImageIcon, Check } from 'lucide-react';
import akinyiImg from '../assets/images/akinyi_sculpture_1786703518419.jpg';
import bosiboriImg from '../assets/images/bosibori_sculpture_1786703532369.jpg';
import morioImg from '../assets/images/morio_sculpture_1786703547674.jpg';
import nyanduseImg from '../assets/images/nyanduse_sculpture_1786703560478.jpg';
import wacukaImg from '../assets/images/wacuka_sculpture_1786703573951.jpg';

const PRESET_SCULPTURE_PHOTOS = [
  {
    name: 'Akinyi Clay Bust',
    url: akinyiImg,
  },
  {
    name: 'Bosibori Obsidian Ceramic',
    url: bosiboriImg,
  },
  {
    name: 'Morio Character Bust',
    url: morioImg,
  },
  {
    name: 'Nyanduse Terracotta',
    url: nyanduseImg,
  },
  {
    name: 'Wacuka Ancestral Bust',
    url: wacukaImg,
  },
  {
    name: 'Cast Bronze Spiral',
    url: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?w=1000&auto=format&fit=crop&q=85',
  },
  {
    name: 'Nordic Carved Wood',
    url: 'https://images.unsplash.com/photo-1544967082-d9d25d867d66?w=1000&auto=format&fit=crop&q=85',
  },
  {
    name: 'Amber Melted Glass',
    url: 'https://images.unsplash.com/photo-1561839561-b13bcfe95249?w=1000&auto=format&fit=crop&q=85',
  },
  {
    name: 'Carrara Marble Figure',
    url: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=1000&auto=format&fit=crop&q=85',
  },
];

export const ListWorkModal: React.FC = () => {
  const {
    isListWorkModalOpen,
    setIsListWorkModalOpen,
    user,
    addSculpture,
    setIsAuthModalOpen,
    setAuthStep,
  } = useAuction();

  const [title, setTitle] = useState('');
  const [artist, setArtist] = useState(user?.name || '');
  const [artistBio, setArtistBio] = useState('');
  const [year, setYear] = useState(2024);
  const [category, setCategory] = useState<Sculpture['category']>('Bronze');
  const [medium, setMedium] = useState('Cast Bronze with Hand Patina');
  const [dimensions, setDimensions] = useState('65 × 40 × 30 cm');
  const [weight, setWeight] = useState('16.0 kg');
  const [startingBid, setStartingBid] = useState(120000);
  const [reservePrice, setReservePrice] = useState(180000);
  const [estimatedValue, setEstimatedValue] = useState('KSh 200,000 – KSh 320,000');
  const [durationDays, setDurationDays] = useState(5);
  const [description, setDescription] = useState('');
  const [provenance, setProvenance] = useState('Direct from artist studio, Nairobi.');
  const [imageUrl, setImageUrl] = useState(PRESET_SCULPTURE_PHOTOS[0].url);

  if (!isListWorkModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      setAuthStep('signin');
      setIsAuthModalOpen(true);
      return;
    }

    const end = new Date();
    end.setDate(end.getDate() + durationDays);
    end.setHours(end.getHours() + 4);

    addSculpture({
      title,
      artist: artist || user.name,
      artistBio: artistBio || `Contemporary resident sculptor at ${user.organization || 'Creatives Garage'}.`,
      year: Number(year),
      medium,
      category,
      dimensions,
      weight,
      startingBid: Number(startingBid),
      reservePrice: Number(reservePrice),
      estimatedValue,
      imageUrl,
      galleryImages: [imageUrl],
      endTime: end.toISOString(),
      description,
      provenance,
      authenticityCertificate: `CG-FORMA-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)} signed by Curatorial Board`,
      sellerId: user.id,
      sellerName: user.name,
      sellerOrg: user.organization || 'Creatives Garage Cohort',
    });
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          setImageUrl(reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/60 backdrop-blur-sm overflow-y-auto">
      <div className="fixed inset-0" onClick={() => setIsListWorkModalOpen(false)} />

      <div className="relative w-full max-w-2xl bg-white border border-gray-200 rounded-2xl shadow-2xl overflow-hidden z-10 my-auto max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="p-5 border-b border-gray-200 flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
              Artist Consignment
            </span>
            <h2 className="text-xl font-bold text-gray-950 font-serif tracking-tight">
              List Sculpture for Live Auction
            </h2>
          </div>
          <button
            id="list-work-close-btn"
            onClick={() => setIsListWorkModalOpen(false)}
            className="p-2 text-gray-400 hover:text-gray-900 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Form Body */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-5 text-sm">
          {/* Artwork Photo Selector */}
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-2">
              Sculpture Master Image
            </label>
            <div className="flex flex-col sm:flex-row gap-4 items-center">
              <div className="w-32 h-32 rounded-xl bg-gray-100 border border-gray-200 overflow-hidden flex-shrink-0 relative group">
                <img src={imageUrl} alt="Preview" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <ImageIcon className="w-6 h-6 text-white" />
                </div>
              </div>

              <div className="flex-1 w-full space-y-2">
                <p className="text-xs text-gray-500">
                  Select from preset studio photographs, upload a high-res image, or paste an image URL:
                </p>
                
                {/* Presets row */}
                <div className="flex items-center space-x-1.5 overflow-x-auto pb-1">
                  {PRESET_SCULPTURE_PHOTOS.map((p, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setImageUrl(p.url)}
                      className={`w-10 h-10 rounded-lg overflow-hidden border-2 flex-shrink-0 cursor-pointer ${
                        imageUrl === p.url ? 'border-black' : 'border-gray-200 opacity-60'
                      }`}
                      title={p.name}
                    >
                      <img src={p.url} alt={p.name} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>

                <div className="flex items-center space-x-2">
                  <input
                    type="text"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    placeholder="https://..."
                    className="flex-1 px-3 py-1.5 bg-gray-50 border border-gray-300 rounded-lg text-xs text-gray-900"
                  />
                  <label className="px-3 py-1.5 rounded-lg bg-gray-100 hover:bg-gray-200 text-xs font-medium text-gray-800 border border-gray-300 cursor-pointer flex items-center space-x-1">
                    <Upload className="w-3 h-3" />
                    <span>Upload</span>
                    <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* Title & Artist */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                Artwork Title *
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Spiral of Continuity"
                className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-300 rounded-lg text-gray-900 text-sm focus:outline-none focus:border-black"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                Artist Name *
              </label>
              <input
                type="text"
                required
                value={artist}
                onChange={(e) => setArtist(e.target.value)}
                placeholder="e.g. Njoki Kimwaki"
                className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-300 rounded-lg text-gray-900 text-sm focus:outline-none focus:border-black"
              />
            </div>
          </div>

          {/* Category & Medium */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as Sculpture['category'])}
                className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-300 rounded-lg text-gray-900 text-sm focus:outline-none focus:border-black"
              >
                <option value="Terracotta & Clay">Terracotta & Clay</option>
                <option value="Ceramic & Mixed">Ceramic & Mixed</option>
                <option value="Bronze">Bronze</option>
                <option value="Wood">Wood</option>
                <option value="Glass">Glass</option>
                <option value="Marble & Stone">Marble & Stone</option>
                <option value="Metal">Metal</option>
                <option value="Kinetic">Kinetic</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                Medium / Exact Materials
              </label>
              <input
                type="text"
                value={medium}
                onChange={(e) => setMedium(e.target.value)}
                placeholder="e.g. Reclaimed Nairobi Bronze & Terracotta"
                className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-300 rounded-lg text-gray-900 text-sm focus:outline-none focus:border-black"
              />
            </div>
          </div>

          {/* Dimensions, Weight, Year */}
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                Dimensions
              </label>
              <input
                type="text"
                value={dimensions}
                onChange={(e) => setDimensions(e.target.value)}
                placeholder="e.g. 75 × 40 × 35 cm"
                className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-gray-900 text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                Weight
              </label>
              <input
                type="text"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                placeholder="e.g. 18.2 kg"
                className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-gray-900 text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                Creation Year
              </label>
              <input
                type="number"
                value={year}
                onChange={(e) => setYear(Number(e.target.value))}
                className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-gray-900 text-xs"
              />
            </div>
          </div>

          {/* Pricing & Duration */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3.5 bg-gray-50 rounded-xl border border-gray-200">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Starting Bid (KSh) *
              </label>
              <input
                type="number"
                required
                min={1000}
                step={5000}
                value={startingBid}
                onChange={(e) => setStartingBid(Number(e.target.value))}
                className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg text-gray-900 font-bold text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Reserve Price (KSh)
              </label>
              <input
                type="number"
                min={startingBid}
                step={5000}
                value={reservePrice}
                onChange={(e) => setReservePrice(Number(e.target.value))}
                className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg text-gray-900 font-bold text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Auction Duration
              </label>
              <select
                value={durationDays}
                onChange={(e) => setDurationDays(Number(e.target.value))}
                className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg text-gray-900 text-sm"
              >
                <option value={3}>3 Days</option>
                <option value={5}>5 Days</option>
                <option value={7}>7 Days</option>
                <option value={10}>10 Days</option>
              </select>
            </div>
          </div>

          {/* Description & Provenance */}
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5">
              Description & Artistic Intent
            </label>
            <textarea
              rows={3}
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the conceptual background, metallurgical or sculptural techniques, and light interplay of the piece..."
              className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-300 rounded-lg text-gray-900 text-sm focus:outline-none focus:border-black"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5">
              Provenance / Exhibitions
            </label>
            <input
              type="text"
              value={provenance}
              onChange={(e) => setProvenance(e.target.value)}
              placeholder="e.g. Creatives Garage Residency Showcase, Nairobi."
              className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-300 rounded-lg text-gray-900 text-sm focus:outline-none focus:border-black"
            />
          </div>

          {/* Submit */}
          <div className="pt-2">
            <button
              type="submit"
              id="list-work-submit-btn"
              className="w-full py-3 px-4 rounded-xl bg-black hover:bg-neutral-800 text-white font-bold text-sm tracking-wide shadow-sm transition-all cursor-pointer"
            >
              Publish to Live Auction Room
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
