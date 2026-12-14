function Footer({ footer }) {
  if (!footer) return null;

  const menuItems = footer.menu || [];

  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-top">
          {/* Left: Logo & Short Info */}
          <div className="footer-brand">
            {footer.logo && (
              <a href="#" className="footer-logo">
                <img src={footer.logo} alt="Footer Logo" />
              </a>
            )}
            {footer.description && (
              <p className="footer-desc">{footer.description}</p>
            )}
          </div>

        
        </div>

        {/* Bottom Copyright Bar */}
        <div className="footer-bottom">
          <p>{footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;