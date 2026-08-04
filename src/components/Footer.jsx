function Footer() {
  return (
    <footer className="fixed bottom-0 w-full z-50 bg-[var(--color-surface-container)]/70 backdrop-blur-md border-t border-[var(--color-outline-variant)]/20 shadow-[0_-10px_30px_rgba(47,62,70,0.05)]">
      <div className="flex flex-col md:flex-row justify-between items-center py-4 gap-4 md:gap-0 container">
        <div className="font-semibold font-label-md">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-tertiary to-secondary">SereneMind</span>
        </div>
        <div className="text-center text-[var(--color-secondary)] font-body-md">
          © 2026 SereneMind. Your safety is our priority.
        </div>
        <nav className="flex gap-4">
          <a href="#" className="text-[var(--color-on-surface-variant)] hover:text-[var(--color-primary)] transition-colors duration-200 no-underline font-label-sm">Privacy &amp; Data Sanitization</a>
        </nav>
      </div>
    </footer>
  );
}

export default Footer;
