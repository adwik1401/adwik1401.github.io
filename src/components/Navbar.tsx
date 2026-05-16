import './Navbar.css';

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="container navbar-inner">
        <span className="navbar-logo">
          AV<span className="navbar-dot">.</span>
        </span>
        <div className="navbar-links">
          <a href="#projects">Projects</a>
          <a href="#contact" className="navbar-cta">Hire me</a>
        </div>
      </div>
    </nav>
  );
}
