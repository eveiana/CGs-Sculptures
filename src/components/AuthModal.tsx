import React, { useState } from 'react';
import { useAuction } from '../context/AuctionContext';
import { DEFAULT_USERS } from '../data/sculptures';
import { User } from '../types';
import { X, Check, ArrowLeft, Shield, Mail, Lock, UserPlus, HelpCircle } from 'lucide-react';

export const AuthModal: React.FC = () => {
  const {
    isAuthModalOpen,
    setIsAuthModalOpen,
    authStep,
    setAuthStep,
    loginWithUser,
  } = useAuction();

  const [selectedGoogleUser, setSelectedGoogleUser] = useState<User | null>(DEFAULT_USERS[0]);
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);
  const [customName, setCustomName] = useState('');

  if (!isAuthModalOpen) return null;

  const handleCustomEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput) return;

    // Check if matches known users or create new custom user
    const existing = DEFAULT_USERS.find((u) => u.email.toLowerCase() === emailInput.toLowerCase());
    if (existing) {
      loginWithUser(existing);
    } else {
      const newUser: User = {
        id: `user-${Date.now()}`,
        name: customName || emailInput.split('@')[0],
        email: emailInput,
        role: 'collector',
        organization: 'Creatives Garage Member',
        walletBalance: 10000,
      };
      loginWithUser(newUser);
    }
  };

  const handleSelectGoogleAccount = (u: User) => {
    setSelectedGoogleUser(u);
    setAuthStep('consent');
  };

  const handleConsentAllow = () => {
    if (selectedGoogleUser) {
      loginWithUser(selectedGoogleUser);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      {/* Background close overlay */}
      <div
        className="absolute inset-0"
        onClick={() => setIsAuthModalOpen(false)}
      />

      <div className="relative w-full max-w-md bg-white border border-gray-200 rounded-2xl shadow-2xl overflow-hidden z-10">
        {/* Top close button */}
        <button
          id="auth-modal-close-btn"
          onClick={() => setIsAuthModalOpen(false)}
          className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-900 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors cursor-pointer z-20"
        >
          <X className="w-4 h-4" />
        </button>

        {/* ========================================================
            SCREEN 1: Standard Sign-In / Sign-Up View
           ======================================================== */}
        {authStep === 'signin' && (
          <div className="p-6 sm:p-8">
            <div className="text-center mb-8">
              {/* Brand icon */}
              <div className="w-10 h-10 mx-auto rounded-xl bg-black flex items-center justify-center text-white mb-3 shadow-md">
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 14.5h-2v-2h2v2zm0-4h-2V7h2v5.5z"/>
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-gray-950 font-serif tracking-tight">
                {isSignUp ? 'Create your collector account' : 'Welcome back'}
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                {isSignUp ? 'Join Creatives Garage contemporary sculpture auctions' : 'Sign in to continue bidding'}
              </p>
            </div>

            {/* Continue with Google Button */}
            <button
              id="auth-continue-google-btn"
              onClick={() => setAuthStep('google-chooser')}
              className="w-full py-2.5 px-4 rounded-lg bg-white hover:bg-gray-50 text-gray-900 border border-gray-300 text-sm font-medium flex items-center justify-center space-x-3 transition-colors cursor-pointer shadow-sm"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path
                  fill="#EA4335"
                  d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.7 14.8 1 12 1 7.5 1 3.7 3.6 1.9 7.3l3.7 2.9C6.5 7.4 9 5 12 5z"
                />
                <path
                  fill="#4285F4"
                  d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.8z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.6 14.8c-.2-.7-.4-1.5-.4-2.3s.1-1.6.4-2.3L1.9 7.3C.7 9.7 0 12.3 0 15s.7 5.3 1.9 7.7l3.7-2.9z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3 0-5.5-2.4-6.4-5.2L1.9 16c1.8 3.7 5.6 7 10.1 7z"
                />
              </svg>
              <span>Continue with Google</span>
            </button>

            {/* Divider OR */}
            <div className="relative my-6 text-center">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200" />
              </div>
              <span className="relative px-3 bg-white text-xs uppercase tracking-wider text-gray-400 font-semibold">
                OR
              </span>
            </div>

            {/* Email & Password Form */}
            <form onSubmit={handleCustomEmailSubmit} className="space-y-4">
              {isSignUp && (
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1.5">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={customName}
                    onChange={(e) => setCustomName(e.target.value)}
                    placeholder="e.g. Njoki Kimwaki"
                    className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-300 rounded-lg text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-black transition-colors"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1.5">
                  Email
                </label>
                <input
                  type="email"
                  required
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-300 rounded-lg text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-black transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1.5">
                  Password
                </label>
                <input
                  type="password"
                  required
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-300 rounded-lg text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-black transition-colors"
                />
              </div>

              <button
                type="submit"
                id="auth-submit-btn"
                className="w-full py-2.5 px-4 rounded-lg bg-black hover:bg-neutral-800 text-white text-sm font-semibold transition-colors cursor-pointer shadow-sm"
              >
                {isSignUp ? 'Create Account' : 'Sign in'}
              </button>
            </form>

            {/* Quick Demo Pre-fill accounts shortcut */}
            <div className="mt-5 pt-4 border-t border-gray-100 text-center">
              <p className="text-[11px] text-gray-500 mb-2 font-medium">Quick switch demo accounts:</p>
              <div className="flex items-center justify-center space-x-2">
                <button
                  type="button"
                  onClick={() => loginWithUser(DEFAULT_USERS[0])}
                  className="text-xs px-2.5 py-1 rounded bg-gray-100 hover:bg-gray-200 text-gray-700 hover:text-black border border-gray-200 transition-colors cursor-pointer"
                >
                  Evaline (Collector)
                </button>
                <button
                  type="button"
                  onClick={() => loginWithUser(DEFAULT_USERS[1])}
                  className="text-xs px-2.5 py-1 rounded bg-gray-100 hover:bg-gray-200 text-gray-700 hover:text-black border border-gray-200 transition-colors cursor-pointer"
                >
                  Njoki (Artist / CG)
                </button>
              </div>
            </div>

            {/* Footer toggle & back */}
            <div className="mt-5 text-center space-y-2 text-xs">
              <p className="text-gray-500">
                {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
                <button
                  type="button"
                  onClick={() => setIsSignUp(!isSignUp)}
                  className="text-black hover:underline font-semibold cursor-pointer"
                >
                  {isSignUp ? 'Sign in' : 'Sign up'}
                </button>
              </p>
              <div>
                <button
                  type="button"
                  onClick={() => setIsAuthModalOpen(false)}
                  className="text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"
                >
                  ← Back to auctions
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================
            SCREEN 2: Google Account Chooser
           ======================================================== */}
        {authStep === 'google-chooser' && (
          <div className="p-6 sm:p-8 bg-white">
            <button
              onClick={() => setAuthStep('signin')}
              className="flex items-center space-x-1.5 text-xs text-gray-500 hover:text-gray-900 mb-5 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back</span>
            </button>

            <div className="text-center mb-6">
              {/* Google G Logo */}
              <div className="w-9 h-9 mx-auto mb-3 flex items-center justify-center">
                <svg className="w-8 h-8" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.8z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3 0-5.5-2.4-6.4-5.2L1.9 16c1.8 3.7 5.6 7 10.1 7z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.6 14.8c-.2-.7-.4-1.5-.4-2.3s.1-1.6.4-2.3L1.9 7.3C.7 9.7 0 12.3 0 15s.7 5.3 1.9 7.7l3.7-2.9z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.7 14.8 1 12 1 7.5 1 3.7 3.6 1.9 7.3l3.7 2.9C6.5 7.4 9 5 12 5z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-950 tracking-tight">Choose an account</h3>
              <p className="text-xs text-gray-500 mt-1">to continue to Sculpture Auction House</p>
            </div>

            {/* Account List */}
            <div className="space-y-2 border-y border-gray-100 py-2">
              {DEFAULT_USERS.map((u) => (
                <button
                  key={u.id}
                  id={`google-account-${u.id}`}
                  onClick={() => handleSelectGoogleAccount(u)}
                  className="w-full p-3 rounded-xl flex items-center space-x-3.5 hover:bg-gray-50 text-left transition-colors cursor-pointer group border border-transparent hover:border-gray-200"
                >
                  <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-900 flex items-center justify-center text-white font-bold text-base flex-shrink-0 border border-gray-200">
                    {u.avatar ? (
                      <img src={u.avatar} alt={u.name} className="w-full h-full object-cover" />
                    ) : (
                      u.name[0]
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-gray-900 group-hover:text-black transition-colors truncate">
                      {u.name}
                    </p>
                    <p className="text-xs text-gray-500 truncate">{u.email}</p>
                    {u.organization && (
                      <span className="text-[10px] text-gray-400 block truncate">{u.organization}</span>
                    )}
                  </div>
                </button>
              ))}

              <button
                onClick={() => {
                  setAuthStep('signin');
                  setIsSignUp(true);
                }}
                className="w-full p-3 rounded-xl flex items-center space-x-3.5 hover:bg-gray-50 text-left transition-colors cursor-pointer border border-transparent hover:border-gray-200"
              >
                <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600">
                  <UserPlus className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-700">Use another account</p>
                </div>
              </button>
            </div>

            <p className="mt-6 text-[11px] text-gray-400 text-center leading-relaxed">
              Before using this app, you can review Creatives Garage's Privacy Policy and Terms of Service.
            </p>
          </div>
        )}

        {/* ========================================================
            SCREEN 3: Permissions Consent Screen
           ======================================================== */}
        {authStep === 'consent' && selectedGoogleUser && (
          <div className="p-6 sm:p-8 bg-white">
            <div className="text-center mb-6">
              {/* App Badge */}
              <div className="w-12 h-12 mx-auto rounded-xl bg-gray-100 border border-gray-300 flex items-center justify-center text-gray-950 font-bold text-xl mb-4 shadow-sm">
                <span className="font-serif text-black">S</span>
              </div>
              <h3 className="text-lg font-bold text-gray-950 tracking-tight">
                Grant permission to Sculpture Auction House to see:
              </h3>
            </div>

            <div className="space-y-3 bg-gray-50 p-4 rounded-xl border border-gray-200 mb-6">
              <div className="flex items-center space-x-3 text-sm text-gray-800">
                <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center flex-shrink-0">
                  <Check className="w-3.5 h-3.5" />
                </div>
                <span>Your email address</span>
              </div>

              <div className="flex items-center space-x-3 text-sm text-gray-800">
                <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center flex-shrink-0">
                  <Check className="w-3.5 h-3.5" />
                </div>
                <span>Your profile information</span>
              </div>
            </div>

            {/* Action Buttons (Deny / Allow) */}
            <div className="flex items-center space-x-3">
              <button
                id="consent-deny-btn"
                onClick={() => setAuthStep('google-chooser')}
                className="w-1/2 py-2.5 px-4 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 hover:text-black text-sm font-semibold transition-colors cursor-pointer border border-gray-300"
              >
                Deny
              </button>
              <button
                id="consent-allow-btn"
                onClick={handleConsentAllow}
                className="w-1/2 py-2.5 px-4 rounded-lg bg-black hover:bg-neutral-800 text-white text-sm font-semibold transition-colors cursor-pointer shadow-sm"
              >
                Allow
              </button>
            </div>

            <div className="mt-6 pt-4 border-t border-gray-100 text-center">
              <p className="text-xs text-gray-500">
                Logged in as <span className="text-gray-900 font-medium">{selectedGoogleUser.email}</span>
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
