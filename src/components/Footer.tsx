'use client';

import React, { useState } from 'react';
import { useBakery } from '@/context/BakeryContext';

export default function Footer() {
  const { setIsModalOpen, showToast } = useBakery();
  const [newsletterEmail, setNewsletterEmail] = useState('');

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    showToast('🌾 Welcome to the Bake Club! You will receive weekend bake drop alerts.');
    setNewsletterEmail('');
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="logo">
              <div className="logo-icon">C</div>
              <div className="logo-text">
                <span className="logo-name" style={{ color: 'var(--color-white)' }}>Cornerstone</span>
                <span className="logo-tagline" style={{ color: 'var(--color-amber-light)' }}>Sourdough & Bakes</span>
              </div>
            </div>
            <p>
              7 years of slow fermentation, laminated doughs, and neighbourly warmth. Now expanding to wholesale & our second location.
            </p>
          </div>

          <div className="footer-col">
            <h4>Navigation</h4>
            <ul className="footer-links">
              <li><a href="#hero">Home</a></li>
              <li><a href="#daily-shelf">Fresh Daily Shelf</a></li>
              <li><a href="#craft-studio">Loaf Spec Studio</a></li>
              <li><a href="#wholesale">Wholesale Supply</a></li>
              <li><a href="#story">Our 7-Year Story</a></li>
              <li><a href="#locations">Locations</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Wholesale B2B</h4>
            <ul className="footer-links">
              <li>
                <button
                  onClick={() => setIsModalOpen(true)}
                  style={{ background: 'none', border: 'none', color: 'var(--color-light-muted)', cursor: 'pointer', textAlign: 'left', font: 'inherit' }}
                >
                  Request Chef Sample Box
                </button>
              </li>
              <li><a href="#wholesale">Custom Crust & Crumb Specs</a></li>
              <li><a href="#wholesale">6:00 AM Delivery Map</a></li>
              <li><a href="#wholesale">Wholesale Portal Login</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Weekend Bake Drops</h4>
            <p style={{ fontSize: '0.875rem', color: 'var(--color-light-muted)', marginBottom: '0.8rem' }}>
              Subscribe to get notified about special seasonal bake drops and weekend specials.
            </p>
            <form className="footer-newsletter-form" onSubmit={handleNewsletter}>
              <input
                type="email"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                className="form-input"
                placeholder="Enter your email"
                required
                style={{ background: 'rgba(255,255,255,0.08)', borderColor: 'rgba(255,255,255,0.15)' }}
              />
              <button type="submit" className="btn btn-primary" style={{ padding: '0.65rem 1rem' }}>
                Join Bake Club
              </button>
            </form>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Cornerstone Sourdough & Bakes. All rights reserved.</span>
          <span>Baked with wild starter Barnaby • 7 Years on the Corner</span>
        </div>
      </div>
    </footer>
  );
}
