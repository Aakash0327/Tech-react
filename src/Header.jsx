import { useState } from 'react';
import { Link } from 'react-router-dom';

function toReactRoute(url) {
  if (!url || url === '#') return '/';
  if (url.startsWith('#')) return '/' + url;

  try {
    const parsed = new URL(url);
    if (parsed.hostname === 'localhost') {
      let path = parsed.pathname.replace(/^\/React-Project/i, '');
      path = path.replace(/\/$/, '') || '/';
      if (path.toLowerCase() === '/home') return '/';
      return path;
    }
    return url;
  } catch {
    return url;
  }
}

function Header({ header }) {
  const [menuOpen, setMenuOpen] = useState(false);

  if (!header) return null;

  const menuItems = header.menu || [];

  return (
    <header className="site-header">
      <div className="header-container">
        {/* Left: Logo */}
        <Link to="/" className="header-logo">
          {header.logo ? (
            <img src={header.logo} alt="Site Logo" />
          ) : (
            <span className="header-logo-text">Phoenix</span>
          )}
        </Link>

        {/* Center: Dynamic WP Menu */}
        <nav className={`header-nav ${menuOpen ? 'open' : ''}`}>
          <ul>
            {menuItems.map((item) => {
              const target = toReactRoute(item.url);
              const isExternal = target.startsWith('http');

              return (
                <li key={item.id}>
                  {isExternal ? (
                    <a
                      href={target}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => setMenuOpen(false)}
                    >
                      {item.title}
                    </a>
                  ) : (
                    <Link to={target} onClick={() => setMenuOpen(false)}>
                      {item.title}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>

          {header.button_text && (
            <a
              href={header.button_link || ''}
              className="header-cta-btn mobile-only-cta"
              onClick={() => setMenuOpen(false)}
            >
              {header.button_text}
            </a>
          )}
        </nav>

        {/* Right: Pink Pill CTA Button */}
        <div className="header-actions">
          {header.button_text && (
            <a
              href={header.button_link || ''}
              className="header-cta-btn desktop-only-cta"
            >
              {header.button_text}
            </a>
          )}

          <button
            type="button"
            className={`menu-toggle ${menuOpen ? 'active' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle Menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;