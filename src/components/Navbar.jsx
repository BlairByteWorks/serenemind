import { Link, useLocation } from 'react-router-dom';

function Navbar() {
  const location = useLocation();
  
  const isActive = (path) => location.pathname === path;

  return (
    <header className="fixed top-0 w-full z-50 bg-surface-container/70 backdrop-blur-md border-b border-outline-variant/20 shadow-[0_10px_30px_rgba(47,62,70,0.05)]">
      <div className="flex justify-between items-center py-4 container">
        <Link to="/" className="flex items-center gap-2 no-underline font-bold font-headline-md">
          <span className="material-symbols-outlined icon-filled text-primary">spa</span>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-tertiary to-secondary">SereneMind</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6">
          <Link to="/" className={`no-underline transition-colors duration-200 pb-1 hover:text-primary font-label-md ${isActive('/') ? 'border-b-2 border-primary font-bold text-primary' : 'text-on-surface-variant'}`}>Home</Link>
          <Link to="/about" className={`no-underline transition-colors duration-200 pb-1 hover:text-primary font-label-md ${isActive('/about') ? 'border-b-2 border-primary font-bold text-primary' : 'text-on-surface-variant'}`}>About</Link>
          <Link to="/chat" className={`no-underline transition-colors duration-200 pb-1 hover:text-primary font-label-md ${isActive('/chat') ? 'border-b-2 border-primary font-bold text-primary' : 'text-on-surface-variant'}`}>Chat</Link>
        </nav>
        <div className="flex items-center gap-2">
          <div className="hidden sm:flex items-center gap-1 bg-primary/10 text-primary px-3 py-1 rounded-full">
            <span className="material-symbols-outlined icon-filled text-[16px]">lock</span>
            <span className="font-label-sm">Secure &amp; Encrypted</span>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
