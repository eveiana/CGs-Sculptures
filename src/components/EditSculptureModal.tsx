import React, { useState, useEffect, useRef } from 'react';
import { useAuction } from '../context/AuctionContext';
import { Sculpture, FilterCategory } from '../types';
import {
  X,
  Upload,
  Image as ImageIcon,
  Trash2,
  Plus,
  Save,
  RotateCcw,
  Check,
  AlertTriangle,
  Sparkles,
  ShieldCheck,
  Layers,
  DollarSign,
  FileText,
  Info,
  Star,
  ExternalLink,
} from 'lucide-react';
import { formatCurrency } from '../utils/helpers';

const CATEGORIES: FilterCategory[] = [
  'Terracotta & Clay',
  'Ceramic & Mixed',
  'Bronze',
  'Wood',
  'Glass',
  'Marble & Stone',
  'Metal',
  'Kinetic',
];

export const EditSculptureModal: React.FC = () => {
  const {
    editingSculpture,
    setEditingSculpture,
    updateSculpture,
    deleteSculpture,
  } = useAuction();

  if (!editingSculpture) return null;

  // Form states initialized with current editing lot
  const [title, setTitle] = useState(editingSculpture.title);
  const [artist, setArtist] = useState(editingSculpture.artist);
  const [artistBio, setArtistBio] = useState(editingSculpture.artistBio || '');
  const [year, setYear] = useState(editingSculpture.year);
  const [category, setCategory] = useState<Sculpture['category']>(editingSculpture.category);
  const [medium, setMedium] = useState(editingSculpture.medium);
  const [dimensions, setDimensions] = useState(editingSculpture.dimensions);
  const [weight, setWeight] = useState(editingSculpture.weight);
  const [startingBid, setStartingBid] = useState(editingSculpture.startingBid);
  const [currentBid, setCurrentBid] = useState(editingSculpture.currentBid);
  const [reservePrice, setReservePrice] = useState(editingSculpture.reservePrice);
  const [estimatedValue, setEstimatedValue] = useState(editingSculpture.estimatedValue);
  const [status, setStatus] = useState<Sculpture['status']>(editingSculpture.status);
  const [featured, setFeatured] = useState<boolean>(editingSculpture.featured ?? false);
  const [description, setDescription] = useState(editingSculpture.description);
  const [provenance, setProvenance] = useState(editingSculpture.provenance);
  const [authenticityCertificate, setAuthenticityCertificate] = useState(editingSculpture.authenticityCertificate);
  
  // Images
  const [imageUrl, setImageUrl] = useState(editingSculpture.imageUrl);
  const [galleryImages, setGalleryImages] = useState<string[]>(
    editingSculpture.galleryImages?.length > 0
      ? editingSculpture.galleryImages
      : [editingSculpture.imageUrl]
  );
  
  const [activeTab, setActiveTab] = useState<'photos' | 'details' | 'pricing' | 'story'>('photos');
  const [isDeleting, setIsDeleting] = useState(false);
  const [uploadFeedback, setUploadFeedback] = useState<string | null>(null);

  const mainFileInputRef = useRef<HTMLInputElement>(null);
  const galleryFileInputRef = useRef<HTMLInputElement>(null);

  // Sync if editing target changes
  useEffect(() => {
    setTitle(editingSculpture.title);
    setArtist(editingSculpture.artist);
    setArtistBio(editingSculpture.artistBio || '');
    setYear(editingSculpture.year);
    setCategory(editingSculpture.category);
    setMedium(editingSculpture.medium);
    setDimensions(editingSculpture.dimensions);
    setWeight(editingSculpture.weight);
    setStartingBid(editingSculpture.startingBid);
    setCurrentBid(editingSculpture.currentBid);
    setReservePrice(editingSculpture.reservePrice);
    setEstimatedValue(editingSculpture.estimatedValue);
    setStatus(editingSculpture.status);
    setFeatured(editingSculpture.featured ?? false);
    setDescription(editingSculpture.description);
    setProvenance(editingSculpture.provenance);
    setAuthenticityCertificate(editingSculpture.authenticityCertificate);
    setImageUrl(editingSculpture.imageUrl);
    setGalleryImages(
      editingSculpture.galleryImages?.length > 0
        ? editingSculpture.galleryImages
        : [editingSculpture.imageUrl]
    );
    setIsDeleting(false);
  }, [editingSculpture]);

  // Handle local main photo file upload
  const handleMainFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('Please upload a valid image file (JPG, PNG, WebP).');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      if (result) {
        setImageUrl(result);
        // Also ensure it is in the gallery images
        setGalleryImages((prev) => {
          if (!prev.includes(result)) {
            return [result, ...prev];
          }
          return prev;
        });
        setUploadFeedback('Cover image successfully uploaded and updated!');
        setTimeout(() => setUploadFeedback(null), 3000);
      }
    };
    reader.readAsDataURL(file);
  };

  // Handle local gallery files upload (multiple)
  const handleGalleryFilesUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    Array.from(files).forEach((file: File) => {
      if (!file.type.startsWith('image/')) return;
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result as string;
        if (result) {
          setGalleryImages((prev) => [...prev, result]);
        }
      };
      reader.readAsDataURL(file);
    });

    setUploadFeedback(`${files.length} photo(s) added to lot gallery!`);
    setTimeout(() => setUploadFeedback(null), 3000);
  };

  // Add image by URL
  const handleAddImageUrl = () => {
    const url = prompt('Enter public image URL:');
    if (url && url.trim()) {
      setGalleryImages((prev) => [...prev, url.trim()]);
    }
  };

  // Remove photo from gallery
  const handleRemoveGalleryImage = (index: number) => {
    const targetImg = galleryImages[index];
    const updated = galleryImages.filter((_, i) => i !== index);
    setGalleryImages(updated);
    
    // If the removed image was the main cover, set the first available image as cover
    if (targetImg === imageUrl && updated.length > 0) {
      setImageUrl(updated[0]);
    }
  };

  // Set selected gallery image as primary cover
  const handleSetAsPrimary = (img: string) => {
    setImageUrl(img);
    setUploadFeedback('Set as primary cover image!');
    setTimeout(() => setUploadFeedback(null), 2500);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();

    const sanitizedGallery = galleryImages.length > 0 ? galleryImages : [imageUrl];

    updateSculpture(editingSculpture.id, {
      title,
      artist,
      artistBio,
      year: Number(year),
      category,
      medium,
      dimensions,
      weight,
      startingBid: Number(startingBid),
      currentBid: Number(currentBid),
      reservePrice: Number(reservePrice),
      estimatedValue,
      status,
      featured,
      description,
      provenance,
      authenticityCertificate,
      imageUrl,
      galleryImages: sanitizedGallery,
    });

    setEditingSculpture(null);
  };

  const handleDeleteConfirm = () => {
    deleteSculpture(editingSculpture.id);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-black/60 backdrop-blur-sm overflow-y-auto">
      {/* Backdrop */}
      <div className="fixed inset-0" onClick={() => setEditingSculpture(null)} />

      <div className="relative w-full max-w-4xl bg-white border border-gray-200 rounded-2xl shadow-2xl overflow-hidden z-10 my-auto max-h-[92vh] flex flex-col">
        {/* Header Bar */}
        <div className="px-6 py-4 bg-gray-50 border-b border-gray-200 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-lg bg-gray-200 flex items-center justify-center text-black">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h2 className="text-base sm:text-lg font-bold text-gray-950 font-serif">
                  Edit Sculpture Lot
                </h2>
                <span className="px-2 py-0.5 rounded bg-gray-200 text-gray-800 text-[11px] font-mono font-semibold">
                  {editingSculpture.id}
                </span>
              </div>
              <p className="text-xs text-gray-500">
                Admin mode: Upload photos and edit artwork metadata
              </p>
            </div>
          </div>

          <button
            id="edit-modal-close-btn"
            onClick={() => setEditingSculpture(null)}
            className="p-2 text-gray-400 hover:text-gray-900 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Local Admin Banner Notice */}
        <div className="px-6 py-2 bg-gray-100 border-b border-gray-200 flex items-center justify-between text-xs text-gray-700">
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-4 h-4 text-black shrink-0" />
            <span>
              <strong>Admin Mode:</strong> Edits and uploaded photos reflect immediately in your administrative catalog view without affecting client public baseline.
            </span>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-gray-200 bg-white px-6">
          <button
            type="button"
            onClick={() => setActiveTab('photos')}
            className={`py-3 px-4 text-xs sm:text-sm font-semibold border-b-2 transition-colors flex items-center space-x-2 cursor-pointer ${
              activeTab === 'photos'
                ? 'border-black text-gray-950 font-bold'
                : 'border-transparent text-gray-500 hover:text-gray-900'
            }`}
          >
            <ImageIcon className="w-4 h-4 text-black" />
            <span>Photos & Gallery ({galleryImages.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('details')}
            className={`py-3 px-4 text-xs sm:text-sm font-semibold border-b-2 transition-colors flex items-center space-x-2 cursor-pointer ${
              activeTab === 'details'
                ? 'border-black text-gray-950 font-bold'
                : 'border-transparent text-gray-500 hover:text-gray-900'
            }`}
          >
            <Layers className="w-4 h-4 text-black" />
            <span>Artwork & Specs</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('pricing')}
            className={`py-3 px-4 text-xs sm:text-sm font-semibold border-b-2 transition-colors flex items-center space-x-2 cursor-pointer ${
              activeTab === 'pricing'
                ? 'border-black text-gray-950 font-bold'
                : 'border-transparent text-gray-500 hover:text-gray-900'
            }`}
          >
            <DollarSign className="w-4 h-4 text-black" />
            <span>Pricing & Status</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('story')}
            className={`py-3 px-4 text-xs sm:text-sm font-semibold border-b-2 transition-colors flex items-center space-x-2 cursor-pointer ${
              activeTab === 'story'
                ? 'border-black text-gray-950 font-bold'
                : 'border-transparent text-gray-500 hover:text-gray-900'
            }`}
          >
            <FileText className="w-4 h-4 text-black" />
            <span>Description & Provenance</span>
          </button>
        </div>

        {/* Upload Success Feedback Banner */}
        {uploadFeedback && (
          <div className="px-6 py-2.5 bg-emerald-50 border-b border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center space-x-2">
            <Check className="w-4 h-4 text-emerald-600" />
            <span>{uploadFeedback}</span>
          </div>
        )}

        {/* Form Body */}
        <form onSubmit={handleSave} className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* TAB 1: PHOTOS & UPLOAD */}
          {activeTab === 'photos' && (
            <div className="space-y-6">
              {/* Primary Cover Image Box */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-gray-700 flex items-center space-x-1.5">
                    <Star className="w-3.5 h-3.5 text-black" />
                    <span>Primary Cover Photo</span>
                  </label>
                  <span className="text-[11px] text-gray-500">
                    Shown on lot cards, catalog grid & main hero stage
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-start">
                  {/* Current Cover Preview */}
                  <div className="relative aspect-square rounded-xl overflow-hidden bg-gray-100 border border-gray-200 group shadow-inner">
                    <img
                      src={imageUrl}
                      alt={title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-2 left-2 px-2 py-0.5 rounded bg-black/80 text-[10px] font-bold uppercase text-white border border-white/20">
                      Primary Cover
                    </div>
                  </div>

                  {/* Upload Controls */}
                  <div className="sm:col-span-2 space-y-3">
                    <div
                      onClick={() => mainFileInputRef.current?.click()}
                      className="border-2 border-dashed border-gray-300 hover:border-black bg-gray-50 hover:bg-gray-100 rounded-xl p-5 text-center cursor-pointer transition-all flex flex-col items-center justify-center space-y-2"
                    >
                      <div className="w-10 h-10 rounded-full bg-gray-200 text-gray-800 flex items-center justify-center">
                        <Upload className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-gray-900">
                          Click to upload new cover photo from your computer
                        </p>
                        <p className="text-[11px] text-gray-500 mt-0.5">
                          Supports PNG, JPG, WebP, GIF (high-res portraits recommended)
                        </p>
                      </div>
                      <input
                        ref={mainFileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleMainFileUpload}
                        className="hidden"
                      />
                    </div>

                    {/* Or URL input */}
                    <div>
                      <label className="block text-[11px] text-gray-500 mb-1">
                        Or enter direct Image URL:
                      </label>
                      <input
                        type="url"
                        value={imageUrl}
                        onChange={(e) => setImageUrl(e.target.value)}
                        placeholder="https://..."
                        className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-xs text-gray-900 focus:outline-none focus:border-black"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Gallery Images Section */}
              <div className="pt-5 border-t border-gray-200">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-gray-700">
                      Gallery & Angle Shots
                    </h3>
                    <p className="text-[11px] text-gray-500">
                      Additional perspectives, texture close-ups & in-situ collector views
                    </p>
                  </div>

                  <div className="flex items-center space-x-2">
                    <button
                      type="button"
                      onClick={() => galleryFileInputRef.current?.click()}
                      className="px-3 py-1.5 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-900 text-xs font-semibold border border-gray-300 flex items-center space-x-1.5 transition-colors cursor-pointer"
                    >
                      <Upload className="w-3.5 h-3.5 text-black" />
                      <span>Upload Photos</span>
                    </button>
                    <input
                      ref={galleryFileInputRef}
                      type="file"
                      multiple
                      accept="image/*"
                      onChange={handleGalleryFilesUpload}
                      className="hidden"
                    />

                    <button
                      type="button"
                      onClick={handleAddImageUrl}
                      className="px-3 py-1.5 rounded-lg bg-white hover:bg-gray-50 text-gray-700 hover:text-black text-xs font-semibold border border-gray-300 flex items-center space-x-1 transition-colors cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add URL</span>
                    </button>
                  </div>
                </div>

                {/* Thumbnails grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-3">
                  {galleryImages.map((img, idx) => {
                    const isCover = img === imageUrl;
                    return (
                      <div
                        key={idx}
                        className={`group relative aspect-square rounded-lg overflow-hidden bg-gray-100 border ${
                          isCover ? 'border-black ring-2 ring-black/20' : 'border-gray-200'
                        }`}
                      >
                        <img
                          src={img}
                          alt={`Gallery ${idx + 1}`}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />

                        {/* Badges / Actions overlay */}
                        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity p-2 flex flex-col justify-between">
                          <div className="flex justify-end space-x-1">
                            <button
                              type="button"
                              onClick={() => handleRemoveGalleryImage(idx)}
                              className="p-1 rounded bg-rose-700 hover:bg-rose-800 text-white transition-colors cursor-pointer"
                              title="Delete photo from gallery"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          {!isCover && (
                            <button
                              type="button"
                              onClick={() => handleSetAsPrimary(img)}
                              className="w-full py-1 px-1.5 rounded bg-black hover:bg-neutral-800 text-white text-[10px] font-bold text-center transition-colors cursor-pointer"
                            >
                              Set as Cover
                            </button>
                          )}
                        </div>

                        {isCover && (
                          <span className="absolute bottom-1 left-1 px-1.5 py-0.5 rounded bg-black text-white text-[9px] font-bold uppercase">
                            Cover
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: ARTWORK SPECS & DETAILS */}
          {activeTab === 'details' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Sculpture Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-gray-950 font-serif font-bold text-base focus:outline-none focus:border-black"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Category *
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as Sculpture['category'])}
                    className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-gray-900 text-sm focus:outline-none focus:border-black"
                  >
                    {CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Artist Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={artist}
                    onChange={(e) => setArtist(e.target.value)}
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-xl text-gray-900 text-sm font-semibold focus:outline-none focus:border-black"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Year of Creation *
                  </label>
                  <input
                    type="number"
                    required
                    value={year}
                    onChange={(e) => setYear(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-xl text-gray-900 text-sm font-semibold focus:outline-none focus:border-black"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Weight (kg)
                  </label>
                  <input
                    type="text"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    placeholder="e.g. 18.2 kg"
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-xl text-gray-900 text-sm focus:outline-none focus:border-black"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Medium & Material Construction *
                </label>
                <input
                  type="text"
                  required
                  value={medium}
                  onChange={(e) => setMedium(e.target.value)}
                  placeholder="e.g. Raw Bisque Terracotta paired with Fired High-Gloss Black Glaze..."
                  className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-xl text-gray-900 text-sm focus:outline-none focus:border-black"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Dimensions (H × W × D) *
                </label>
                <input
                  type="text"
                  required
                  value={dimensions}
                  onChange={(e) => setDimensions(e.target.value)}
                  placeholder="e.g. 72 × 34 × 28 cm"
                  className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-xl text-gray-900 text-sm focus:outline-none focus:border-black"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Artist Biography / Studio Profile
                </label>
                <textarea
                  rows={3}
                  value={artistBio}
                  onChange={(e) => setArtistBio(e.target.value)}
                  placeholder="Background about the artist and their sculpting journey..."
                  className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-xl text-gray-900 text-xs focus:outline-none focus:border-black leading-relaxed"
                />
              </div>
            </div>
          )}

          {/* TAB 3: PRICING & AUCTION STATUS */}
          {activeTab === 'pricing' && (
            <div className="space-y-5">
              <div className="p-4 rounded-xl bg-gray-50 border border-gray-200 space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-gray-700">
                  Auction Pricing (Kenyan Shillings - KSh)
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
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
                      className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-xl text-gray-950 font-bold text-base focus:outline-none focus:border-black"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      Current Bid (KSh) *
                    </label>
                    <input
                      type="number"
                      required
                      min={1000}
                      step={5000}
                      value={currentBid}
                      onChange={(e) => setCurrentBid(Number(e.target.value))}
                      className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-xl text-gray-950 font-bold text-base focus:outline-none focus:border-black"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      Reserve Price (KSh)
                    </label>
                    <input
                      type="number"
                      step={5000}
                      value={reservePrice}
                      onChange={(e) => setReservePrice(Number(e.target.value))}
                      className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-xl text-gray-950 font-bold text-base focus:outline-none focus:border-black"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Curatorial Estimated Value Range
                  </label>
                  <input
                    type="text"
                    value={estimatedValue}
                    onChange={(e) => setEstimatedValue(e.target.value)}
                    placeholder="e.g. KSh 380,000 – KSh 520,000"
                    className="w-full px-3 py-2 bg-white border border-gray-300 rounded-xl text-gray-900 text-sm focus:outline-none focus:border-black"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Auction Lot Status
                  </label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as Sculpture['status'])}
                    className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-gray-900 text-sm font-semibold focus:outline-none focus:border-black"
                  >
                    <option value="live">Live for Bidding</option>
                    <option value="ending_soon">Ending Soon (Urgent Countdown)</option>
                    <option value="upcoming">Upcoming Preview</option>
                    <option value="sold">Sold / Hammer Down</option>
                  </select>
                </div>

                <div className="flex items-center space-x-3 pt-6">
                  <input
                    type="checkbox"
                    id="featured-lot-check"
                    checked={featured}
                    onChange={(e) => setFeatured(e.target.checked)}
                    className="w-4 h-4 rounded text-black focus:ring-black bg-white border-gray-300"
                  />
                  <label htmlFor="featured-lot-check" className="text-xs font-semibold text-gray-800 cursor-pointer">
                    Feature on WATU Hero Collection Showcase
                  </label>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: STORY, PROVENANCE & CERTIFICATE */}
          {activeTab === 'story' && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Sculpture Narrative & Character Description *
                </label>
                <textarea
                  rows={6}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="The story, emotions, character nuances, and artistic journey behind this piece..."
                  className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-gray-900 text-xs leading-relaxed focus:outline-none focus:border-black"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Provenance & Exhibition History
                </label>
                <input
                  type="text"
                  value={provenance}
                  onChange={(e) => setProvenance(e.target.value)}
                  placeholder="e.g. Created for WATU Clay Collection (2025) by Ithayu. First studio release..."
                  className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-xl text-gray-900 text-xs focus:outline-none focus:border-black"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Certificate of Authenticity Registry Code
                </label>
                <input
                  type="text"
                  value={authenticityCertificate}
                  onChange={(e) => setAuthenticityCertificate(e.target.value)}
                  placeholder="e.g. WATU-ITHAYU-2025-BB01 signed original studio certificate..."
                  className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-xl text-gray-900 text-xs focus:outline-none focus:border-black"
                />
              </div>
            </div>
          )}

          {/* Footer Controls & Danger Zone */}
          <div className="pt-6 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              {!isDeleting ? (
                <button
                  type="button"
                  onClick={() => setIsDeleting(true)}
                  className="text-xs text-rose-600 hover:text-rose-700 flex items-center space-x-1.5 transition-colors cursor-pointer py-1.5 px-2 rounded hover:bg-rose-50"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Delete this sculpture lot</span>
                </button>
              ) : (
                <div className="flex items-center space-x-2 bg-rose-50 p-2 rounded-lg border border-rose-200">
                  <span className="text-xs text-rose-800 font-medium">Confirm deletion?</span>
                  <button
                    type="button"
                    onClick={handleDeleteConfirm}
                    className="px-2.5 py-1 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold rounded cursor-pointer"
                  >
                    Yes, Delete
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsDeleting(false)}
                    className="px-2 py-1 bg-gray-200 text-gray-800 hover:bg-gray-300 text-xs rounded cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>

            <div className="flex items-center space-x-3 w-full sm:w-auto justify-end">
              <button
                type="button"
                onClick={() => setEditingSculpture(null)}
                className="px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-gray-100 hover:bg-gray-200 text-gray-700 hover:text-black border border-gray-300 transition-colors cursor-pointer"
              >
                Cancel
              </button>

              <button
                id="btn-save-sculpture-edits"
                type="submit"
                className="px-6 py-2 rounded-xl text-xs sm:text-sm font-bold bg-black hover:bg-neutral-800 text-white shadow-sm transition-all cursor-pointer flex items-center space-x-2"
              >
                <Save className="w-4 h-4" />
                <span>Save Changes</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
