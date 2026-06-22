export default function Navbar() {
  return (
    <nav className="ra-nav">
      <a href="/" className="ra-nav-logo">
        <div className="ra-nav-logo-icon">⚡</div>
        Resume Analyzer
        <span className="ra-nav-badge">Pro</span>
      </a>
      <div className="ra-nav-right">
        <span className="ra-nav-dot" />
        Free to use · No sign-up required
      </div>
    </nav>
  );
}