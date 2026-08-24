import React, { createContext, useContext, useState, useEffect } from 'react';
import { Sculpture, User, Bid, FilterCategory, SortOption } from '../types';
import { INITIAL_SCULPTURES, DEFAULT_USERS } from '../data/sculptures';
import confetti from 'canvas-confetti';

interface ToastNotification {
  id: string;
  type: 'success' | 'outbid' | 'info' | 'bid';
  title: string;
  message: string;
  sculptureId?: string;
  timestamp: string;
}

interface AuctionContextType {
  user: User | null;
  setUser: (user: User | null) => void;
  sculptures: Sculpture[];
  watchlist: string[];
  toggleWatchlist: (sculptureId: string) => void;
  isWatchlisted: (sculptureId: string) => boolean;
  placeBid: (sculptureId: string, amount: number) => { success: boolean; message: string };
  addSculpture: (newSculpture: Omit<Sculpture, 'id' | 'bids' | 'bidCount' | 'currentBid' | 'status' | 'reserveMet'>) => void;
  updateSculpture: (id: string, updatedFields: Partial<Sculpture>) => void;
  deleteSculpture: (id: string) => void;
  resetToDefaultSculptures: () => void;
  selectedSculpture: Sculpture | null;
  setSelectedSculpture: (sculpture: Sculpture | null) => void;
  editingSculpture: Sculpture | null;
  setEditingSculpture: (sculpture: Sculpture | null) => void;
  isAdminMode: boolean;
  setIsAdminMode: (isAdmin: boolean) => void;
  activeView: 'auctions' | 'dashboard' | 'lot-detail';
  setActiveView: (view: 'auctions' | 'dashboard' | 'lot-detail') => void;
  isAuthModalOpen: boolean;
  setIsAuthModalOpen: (open: boolean) => void;
  isListWorkModalOpen: boolean;
  setIsListWorkModalOpen: (open: boolean) => void;
  authStep: 'signin' | 'google-chooser' | 'consent';
  setAuthStep: (step: 'signin' | 'google-chooser' | 'consent') => void;
  toasts: ToastNotification[];
  removeToast: (id: string) => void;
  filterCategory: FilterCategory;
  setFilterCategory: (category: FilterCategory) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  sortBy: SortOption;
  setSortBy: (sort: SortOption) => void;
  loginWithUser: (user: User) => void;
  logout: () => void;
  simulateLiveRoomBid: (sculptureId?: string) => void;
  liveSimulationActive: boolean;
  setLiveSimulationActive: (active: boolean) => void;
}

const AuctionContext = createContext<AuctionContextType | undefined>(undefined);

const STORAGE_KEY_SCULPTURES = 'forma_sculptures_v2';
const STORAGE_KEY_USER = 'forma_current_user_v2';
const STORAGE_KEY_WATCHLIST = 'forma_watchlist_v2';

export const AuctionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // 1. Initial State from localStorage or default
  const [sculptures, setSculptures] = useState<Sculpture[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_SCULPTURES);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Error parsing stored sculptures', e);
      }
    }
    return INITIAL_SCULPTURES;
  });

  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_USER);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Error parsing user', e);
      }
    }
    return null; // Start unauthenticated like video initial state, or easily login
  });

  const [watchlist, setWatchlist] = useState<string[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_WATCHLIST);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Error parsing watchlist', e);
      }
    }
    return ['sculpture-1', 'sculpture-3', 'sculpture-8'];
  });

  const [selectedSculpture, setSelectedSculpture] = useState<Sculpture | null>(null);
  const [editingSculpture, setEditingSculpture] = useState<Sculpture | null>(null);
  const [isAdminMode, setIsAdminMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('forma_admin_mode_v2');
    return saved !== null ? saved === 'true' : true; // Default to admin mode for administrative curation
  });
  const [activeView, setActiveView] = useState<'auctions' | 'dashboard' | 'lot-detail'>('auctions');
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);
  const [isListWorkModalOpen, setIsListWorkModalOpen] = useState<boolean>(false);
  const [authStep, setAuthStep] = useState<'signin' | 'google-chooser' | 'consent'>('signin');
  const [toasts, setToasts] = useState<ToastNotification[]>([]);
  const [filterCategory, setFilterCategory] = useState<FilterCategory>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<SortOption>('ending-soon');
  const [liveSimulationActive, setLiveSimulationActive] = useState<boolean>(true);

  // Sync admin mode to localStorage
  useEffect(() => {
    localStorage.setItem('forma_admin_mode_v2', String(isAdminMode));
  }, [isAdminMode]);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_SCULPTURES, JSON.stringify(sculptures));
  }, [sculptures]);

  useEffect(() => {
    if (user) {
      localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE_KEY_USER);
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_WATCHLIST, JSON.stringify(watchlist));
  }, [watchlist]);

  // Keep selected sculpture in sync with master list
  useEffect(() => {
    if (selectedSculpture) {
      const updated = sculptures.find((s) => s.id === selectedSculpture.id);
      if (updated && JSON.stringify(updated) !== JSON.stringify(selectedSculpture)) {
        setSelectedSculpture(updated);
      }
    }
  }, [sculptures, selectedSculpture]);

  const addToast = (toast: Omit<ToastNotification, 'id' | 'timestamp'>) => {
    const newToast: ToastNotification = {
      ...toast,
      id: `toast-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setToasts((prev) => [newToast, ...prev.slice(0, 4)]);

    setTimeout(() => {
      removeToast(newToast.id);
    }, 5000);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const toggleWatchlist = (sculptureId: string) => {
    setWatchlist((prev) => {
      const exists = prev.includes(sculptureId);
      const updated = exists ? prev.filter((id) => id !== sculptureId) : [...prev, sculptureId];
      const sculpture = sculptures.find((s) => s.id === sculptureId);
      addToast({
        type: 'info',
        title: exists ? 'Removed from Watchlist' : 'Saved to Watchlist',
        message: `${sculpture?.title || 'Sculpture'} is ${exists ? 'no longer' : 'now'} in your tracked lots.`,
        sculptureId,
      });
      return updated;
    });
  };

  const isWatchlisted = (sculptureId: string) => watchlist.includes(sculptureId);

  const loginWithUser = (selectedUser: User) => {
    setUser(selectedUser);
    setIsAuthModalOpen(false);
    setAuthStep('signin');
    addToast({
      type: 'success',
      title: `Welcome back, ${selectedUser.name}!`,
      message: `Signed in via ${selectedUser.organization || 'Forma Contemporary'}. You are authorized for live bidding.`,
    });
  };

  const logout = () => {
    setUser(null);
    setActiveView('auctions');
    addToast({
      type: 'info',
      title: 'Signed out',
      message: 'You have been signed out of Forma Auction House.',
    });
  };

  const placeBid = (sculptureId: string, amount: number): { success: boolean; message: string } => {
    if (!user) {
      setIsAuthModalOpen(true);
      return { success: false, message: 'Please sign in to place a verified bid.' };
    }

    const targetIndex = sculptures.findIndex((s) => s.id === sculptureId);
    if (targetIndex === -1) {
      return { success: false, message: 'Sculpture lot not found.' };
    }

    const target = sculptures[targetIndex];
    if (amount <= target.currentBid) {
      return { success: false, message: `Your bid must be greater than current bid (KSh ${target.currentBid.toLocaleString()}).` };
    }

    const newBid: Bid = {
      id: `bid-${Date.now()}`,
      sculptureId,
      bidderId: user.id,
      bidderName: user.name,
      bidderEmail: user.email,
      bidderAvatar: user.avatar,
      amount,
      timestamp: 'Just now',
    };

    const reserveNowMet = amount >= target.reservePrice;

    const updatedSculpture: Sculpture = {
      ...target,
      currentBid: amount,
      bidCount: target.bidCount + 1,
      reserveMet: reserveNowMet,
      bids: [newBid, ...target.bids],
    };

    const updatedList = [...sculptures];
    updatedList[targetIndex] = updatedSculpture;
    setSculptures(updatedList);

    // Confetti celebration
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#eb573d', '#f97316', '#fbbf24', '#ffffff'],
      });
    } catch (e) {
      // ignore
    }

    addToast({
      type: 'bid',
      title: 'Bid Confirmed!',
      message: `You are currently the highest bidder on "${target.title}" at KSh ${amount.toLocaleString()}.`,
      sculptureId,
    });

    return { success: true, message: 'Bid placed successfully!' };
  };

  const addSculpture = (
    newLot: Omit<Sculpture, 'id' | 'bids' | 'bidCount' | 'currentBid' | 'status' | 'reserveMet'>
  ) => {
    const id = `sculpture-custom-${Date.now()}`;
    const fullLot: Sculpture = {
      ...newLot,
      id,
      currentBid: newLot.startingBid,
      bidCount: 0,
      reserveMet: false,
      status: 'live',
      bids: [],
    };

    setSculptures((prev) => [fullLot, ...prev]);
    setIsListWorkModalOpen(false);

    addToast({
      type: 'success',
      title: 'Sculpture Listed Successfully!',
      message: `"${fullLot.title}" is now open for live auction on Forma.`,
      sculptureId: id,
    });
  };

  const updateSculpture = (id: string, updatedFields: Partial<Sculpture>) => {
    setSculptures((prev) =>
      prev.map((s) => {
        if (s.id === id) {
          const updated = { ...s, ...updatedFields };
          // If startingBid/reservePrice changed, update reserve status
          if (updatedFields.reservePrice !== undefined || updatedFields.currentBid !== undefined) {
            updated.reserveMet = (updated.currentBid ?? s.currentBid) >= (updated.reservePrice ?? s.reservePrice);
          }
          return updated;
        }
        return s;
      })
    );

    // If selected sculpture is the one being updated, refresh it
    if (selectedSculpture && selectedSculpture.id === id) {
      setSelectedSculpture((prev) => (prev ? { ...prev, ...updatedFields } : null));
    }

    addToast({
      type: 'success',
      title: 'Sculpture Updated',
      message: `Modifications to "${updatedFields.title || 'sculpture lot'}" have been saved to your local admin catalog.`,
      sculptureId: id,
    });
  };

  const deleteSculpture = (id: string) => {
    const target = sculptures.find((s) => s.id === id);
    setSculptures((prev) => prev.filter((s) => s.id !== id));
    if (selectedSculpture?.id === id) {
      setSelectedSculpture(null);
    }
    if (editingSculpture?.id === id) {
      setEditingSculpture(null);
    }
    addToast({
      type: 'info',
      title: 'Sculpture Lot Removed',
      message: `"${target?.title || 'Sculpture'}" has been removed from your local catalog.`,
    });
  };

  const resetToDefaultSculptures = () => {
    setSculptures(INITIAL_SCULPTURES);
    localStorage.removeItem(STORAGE_KEY_SCULPTURES);
    setSelectedSculpture(null);
    setEditingSculpture(null);
    addToast({
      type: 'info',
      title: 'Catalog Reset',
      message: 'All sculptures restored to official default WATU curatorial release.',
    });
  };

  // Simulated live room bidding effect for realism
  const simulateLiveRoomBid = (targetId?: string) => {
    const candidateLots = sculptures.filter((s) => s.status !== 'sold');
    if (candidateLots.length === 0) return;

    const chosenLot = targetId ? sculptures.find((s) => s.id === targetId) : candidateLots[Math.floor(Math.random() * candidateLots.length)];
    if (!chosenLot) return;

    // If current highest bidder is our logged-in user, simulated bid will outbid them!
    const roomBidders = [
      { name: 'Klaus V.', email: 'klaus.v@berlin-art.de', org: 'Berlin Collectors Circle' },
      { name: 'Amina Al-Fayed', email: 'amina@doha-modern.qa', org: 'Al-Fayed Trust' },
      { name: 'Tariq Njoroge', email: 'tariq@nairobi-patrons.ke', org: 'Creatives Garage Patron' },
      { name: 'Giselle Laurent', email: 'giselle@geneve-arts.ch', org: 'Geneva Private Vault' },
      { name: 'Marcus Sterling', email: 'sterling@london-fineart.uk', org: 'Mayfair Consortium' },
    ];

    const randomBidder = roomBidders[Math.floor(Math.random() * roomBidders.length)];
    const increment = Math.random() > 0.6 ? 20000 : 10000;
    const newAmount = chosenLot.currentBid + increment;

    const newBid: Bid = {
      id: `sim-bid-${Date.now()}`,
      sculptureId: chosenLot.id,
      bidderId: `sim-user-${Math.random()}`,
      bidderName: randomBidder.name,
      bidderEmail: randomBidder.email,
      amount: newAmount,
      timestamp: 'Just now',
    };

    const isUserOutbid = user && chosenLot.bids.length > 0 && chosenLot.bids[0].bidderId === user.id;

    setSculptures((prev) =>
      prev.map((s) => {
        if (s.id === chosenLot.id) {
          return {
            ...s,
            currentBid: newAmount,
            bidCount: s.bidCount + 1,
            reserveMet: newAmount >= s.reservePrice,
            bids: [newBid, ...s.bids],
          };
        }
        return s;
      })
    );

    if (isUserOutbid) {
      addToast({
        type: 'outbid',
        title: 'You Have Been Outbid!',
        message: `A new bid of KSh ${newAmount.toLocaleString()} was just placed on "${chosenLot.title}". Re-bid to stay in the lead.`,
        sculptureId: chosenLot.id,
      });
    } else {
      addToast({
        type: 'info',
        title: 'Live Auction Activity',
        message: `New bid of KSh ${newAmount.toLocaleString()} placed on "${chosenLot.title}" by ${randomBidder.name}.`,
        sculptureId: chosenLot.id,
      });
    }
  };

  // Live periodic simulation ticks (every 45s if enabled and window is active)
  useEffect(() => {
    if (!liveSimulationActive) return;
    const interval = setInterval(() => {
      // 40% chance every 30s to fire a simulated room bid
      if (Math.random() < 0.4) {
        simulateLiveRoomBid();
      }
    }, 30000);
    return () => clearInterval(interval);
  }, [liveSimulationActive, sculptures, user]);

  return (
    <AuctionContext.Provider
      value={{
        user,
        setUser,
        sculptures,
        watchlist,
        toggleWatchlist,
        isWatchlisted,
        placeBid,
        addSculpture,
        updateSculpture,
        deleteSculpture,
        resetToDefaultSculptures,
        selectedSculpture,
        setSelectedSculpture,
        editingSculpture,
        setEditingSculpture,
        isAdminMode,
        setIsAdminMode,
        activeView,
        setActiveView,
        isAuthModalOpen,
        setIsAuthModalOpen,
        isListWorkModalOpen,
        setIsListWorkModalOpen,
        authStep,
        setAuthStep,
        toasts,
        removeToast,
        filterCategory,
        setFilterCategory,
        searchQuery,
        setSearchQuery,
        sortBy,
        setSortBy,
        loginWithUser,
        logout,
        simulateLiveRoomBid,
        liveSimulationActive,
        setLiveSimulationActive,
      }}
    >
      {children}
    </AuctionContext.Provider>
  );
};

export const useAuction = () => {
  const context = useContext(AuctionContext);
  if (!context) {
    throw new Error('useAuction must be used within an AuctionProvider');
  }
  return context;
};
