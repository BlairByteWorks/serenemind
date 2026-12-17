import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Moon, Sun, LifeBuoy, LogOut, BookOpen, ShieldCheck, ChevronDown } from 'lucide-react';
import SereneMindLogo from '../brand/SereneMindLogo';
import CrisisBanner from '../chat/CrisisBanner';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/chat', label: 'Session' },
  { to: '/journal', label: 'Journal' },
  { to: '/approach', label: 'Approach' },
  { to: '/privacy', label: 'Privacy' },
];

export default function Navbar({ theme, onToggleTheme, user, onSignOut }) {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [crisisModalOpen, setCrisisModalOpen] = useState(false);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const accountMenuRef = useRef(null);

  useEffect(() => {
    if (!crisisModalOpen && !mobileOpen && !accountMenuOpen) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        setCrisisModalOpen(false);
        setMobileOpen(false);
        setAccountMenuOpen(false);
      }
    };
    const handleClickOutside = (e) => {
      if (accountMenuRef.current && !accountMenuRef.current.contains(e.target)) {
        setAccountMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    window.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKey);
      window.removeEventListener('mousedown', handleClickOutside);
    };
  }, [crisisModalOpen, mobileOpen, accountMenuOpen]);

  const isActive = (path) => {
    if (path === '/approach' && location.pathname === '/about') return true;
    return location.pathname === path;
  };

  const initial = (user?.name || user?.email || 'U').trim().charAt(0).toUpperCase();

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-sm-border bg-sm-bg-glass backdrop-blur-md">
        <div className="w-full px-6 sm:px-10 lg:px-14 h-20 sm:h-[88px] flex items-center justify-between gap-6">
          <Link
            to="/"
            className="no-underline focus:outline-none shrink-0"
            onClick={() => setMobileOpen(false)}
          >
            <SereneMindLogo size="lg" />
          </Link>

          <nav className="hidden md:flex items-center gap-1.5" aria-label="Primary">
            {NAV_LINKS.map((item) => {
              const active = isActive(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`px-4 py-2.5 rounded-full text-[15px] font-medium no-underline transition-colors ${
                    active
                      ? 'bg-sm-primary-soft text-sm-primary'
                      : 'text-sm-ink-secondary hover:text-sm-ink'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setCrisisModalOpen(true)}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium border border-sm-border-strong bg-sm-surface text-sm-ink-secondary hover:border-sm-clay transition-colors"
              title="24/7 Crisis Support Helplines"
            >
              <LifeBuoy className="w-4 h-4 text-sm-clay" />
              <span>Crisis Help</span>
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={
                theme === 'daylight'
                  ? 'Switch to Evening Sanctuary mode'
                  : 'Switch to Daylight mode'
              }
              className="p-2.5 rounded-full border border-sm-border bg-sm-surface text-sm-ink-secondary hover:border-sm-primary transition-colors"
            >
              {theme === 'daylight' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            </button>

            {user ? (
              <div className="relative hidden sm:block" ref={accountMenuRef}>
                <button
                  type="button"
                  onClick={() => setAccountMenuOpen((v) => !v)}
                  aria-expanded={accountMenuOpen}
                  aria-haspopup="menu"
                  className="inline-flex items-center gap-2 pl-1.5 pr-3 py-1.5 rounded-full border border-sm-border-strong bg-sm-surface text-sm font-medium text-sm-ink hover:border-sm-primary transition-colors"
                >
                  <span className="w-7 h-7 rounded-full bg-sm-primary text-sm-primary-ink text-xs font-semibold flex items-center justify-center">
                    {initial}
                  </span>
                  <span className="max-w-[96px] truncate">{user.name}</span>
                  <ChevronDown className="w-3.5 h-3.5 text-sm-ink-muted" />
                </button>

                {accountMenuOpen && (
                  <div
                    role="menu"
                    className="absolute right-0 mt-2 w-56 rounded-2xl border border-sm-border-strong bg-sm-surface shadow-sm-lg p-2 flex flex-col gap-1 z-50"
                  >
                    <div className="px-3 py-2 border-b border-sm-border mb-1">
                      <div className="text-xs font-semibold text-sm-ink truncate">{user.name}</div>
                      <div className="text-[11px] text-sm-ink-muted truncate">{user.email}</div>
                    </div>
                    <Link
                      to="/journal"
                      role="menuitem"
                      onClick={() => setAccountMenuOpen(false)}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-sm-ink no-underline hover:bg-sm-surface-muted"
                    >
                      <BookOpen className="w-3.5 h-3.5 text-sm-primary" />
                      <span>Synced Journal</span>
                    </Link>
                    <Link
                      to="/privacy"
                      role="menuitem"
                      onClick={() => setAccountMenuOpen(false)}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-sm-ink no-underline hover:bg-sm-surface-muted"
                    >
                      <ShieldCheck className="w-3.5 h-3.5 text-sm-primary" />
                      <span>Privacy &amp; Account</span>
                    </Link>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setAccountMenuOpen(false);
                        onSignOut?.();
                      }}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-sm-crisis-ink hover:bg-sm-crisis-bg text-left w-full"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              location.pathname !== '/signin' &&
              location.pathname !== '/signup' && (
                <Link
                  to="/signin"
                  className="hidden sm:inline-flex px-4 py-2.5 rounded-full text-sm font-medium no-underline text-sm-ink-secondary hover:text-sm-ink transition-colors"
                >
                  Sign In
                </Link>
              )
            )}

            {location.pathname !== '/chat' && (
              <Link
                to="/chat"
                className="hidden sm:inline-flex sm-btn-primary px-6 py-2.5 text-sm no-underline"
              >
                <span>Start Session</span>
              </Link>
            )}

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className="md:hidden p-2.5 rounded-full border border-sm-border bg-sm-surface text-sm-ink"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="md:hidden border-t border-sm-border bg-sm-surface px-6 py-5 flex flex-col gap-1.5">
            {NAV_LINKS.map((item) => {
              const active = isActive(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className={`px-3.5 py-2.5 rounded-xl text-sm font-medium no-underline ${
                    active ? 'bg-sm-primary-soft text-sm-primary' : 'text-sm-ink'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}

            {user ? (
              <div className="mt-2 pt-2 border-t border-sm-border flex items-center justify-between px-2">
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-sm-ink truncate">{user.name}</div>
                  <div className="text-[11px] text-sm-ink-muted truncate">{user.email}</div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onSignOut?.();
                  }}
                  className="px-3 py-1.5 rounded-full text-xs font-medium border border-sm-border text-sm-ink-secondary"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <div className="mt-2 grid grid-cols-2 gap-2">
                <Link
                  to="/signin"
                  onClick={() => setMobileOpen(false)}
                  className="sm-btn-secondary py-2.5 text-xs no-underline"
                >
                  Sign In
                </Link>
                <Link
                  to="/signup"
                  onClick={() => setMobileOpen(false)}
                  className="sm-btn-primary py-2.5 text-xs no-underline"
                >
                  Create Account
                </Link>
              </div>
            )}

            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                setCrisisModalOpen(true);
              }}
              className="mt-2 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold border border-sm-crisis-border text-sm-crisis-ink bg-sm-crisis-bg"
            >
              <LifeBuoy className="w-4 h-4" />
              <span>24/7 Crisis Support</span>
            </button>
          </div>
        )}
      </header>

      {crisisModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="24/7 Crisis Support Resources"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-[2px]"
          onClick={() => setCrisisModalOpen(false)}
        >
          <div className="w-full max-w-xl" onClick={(e) => e.stopPropagation()}>
            <CrisisBanner onDismiss={() => setCrisisModalOpen(false)} />
          </div>
        </div>
      )}
    </>
  );
}
