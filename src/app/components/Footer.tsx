import Point7 from './Point7'
import { SITE_NAME } from '../lib/site'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
      <div className="footer-grid">
        <div className="footer-col">
          <div className="section-label">{SITE_NAME}</div>
          <a href="/">Browse</a>
          <a href="/categories">Categories</a>
          <a href="/submit">Submit a tool</a>
          <a href="/advertise">Advertise</a>
          <a href="/get-reviewed">Get reviewed</a>
          <a href="/contact">Contact</a>
        </div>
        <div className="footer-col">
          <div className="section-label">Company</div>
          <a href="/about">About</a>
          <a href="/creator">Creator</a>
          <a href="/privacy">Privacy</a>
          <a href="/terms">Terms</a>
          <a href="/refund-policy">Refund policy</a>
          <a href="/affiliate-disclosure">Affiliate disclosure</a>
        </div>
        <div className="footer-col">
          <div className="section-label">Built by Point7</div>
          <a href="https://two.so" target="_blank" rel="noopener noreferrer">TWO Docs</a>
          <a href="https://studybrew.co" target="_blank" rel="noopener noreferrer">Study Brew</a>
          <a href="https://sourtoast.xyz" target="_blank" rel="noopener noreferrer">SourToast</a>
          <a href="https://sorano.space" target="_blank" rel="noopener noreferrer">Sorano</a>
        </div>
      </div>
      <p className="footer-note">{SITE_NAME}, a <Point7 /> project</p>
      </div>
    </footer>
  )
}
