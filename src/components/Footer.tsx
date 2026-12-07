import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="site-footer" id="kontak">
      <div className="footer-main">
        <div className="footer-identity">
          <Link to="/" className="brand footer-brand">
            <span className="brand-icon">S</span>
            <span>SLHS JAKSEL</span>
          </Link>
          <p>
            Portal Informasi Sertifikat Laik Higiene Sanitasi
            <br />
            Suku Dinas Kesehatan Jakarta Selatan
          </p>
        </div>

        <div className="footer-contact">
          <h3>Kontak</h3>

          <div className="footer-contact-item">
            <span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
            </span>
            <p>Jl. Radio 1 No. 8, Kramat Pela, Kebayoran Baru, Jakarta Selatan, DKI Jakarta</p>
          </div>

          <div className="footer-contact-item">
            <span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
            </span>
            <p>021-7395287 (Senin—Jumat, 08:00—16.00 WIB)</p>
          </div>

          <div className="footer-contact-item">
            <span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
            </span>
            <p>sudinkesjs@jakarta.go.id</p>
          </div>

          <div className="footer-contact-item">
            <span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </span>
            <p>@sudinkes_jaksel</p>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© 2026 Suku Dinas Kesehatan Jakarta Selatan</span>
        <span>Informasi resmi akan dilengkapi setelah diverifikasi.</span>
      </div> 
    </footer>
  )
}

export default Footer