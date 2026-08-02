'use client';

import React, { useState, useEffect } from 'react';
import { useBakery } from '@/context/BakeryContext';

export default function Navbar() {
  const { cart, setIsCartOpen, setIsModalOpen } = useBakery();
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header className="navbar" id="navbar" style={{ boxShadow: scrolled ? 'var(--shadow-md)' : 'none' }}>
        <div className="container nav-container">
          <a href="#" className="logo" id="mainLogo">
            <div className="logo-icon">C</div>
            <div className="logo-text">
              <span className="logo-name">Cornerstone</span>
              <span className="logo-tagline">Sourdough & Bakes</span>
            </div>
          </a>

          <nav>
            <ul className="nav-links" id="desktopNavLinks">
              <li><a href="#hero" className="nav-link">Home</a></li>
              <li><a href="#daily-shelf" className="nav-link">Daily Shelf</a></li>
              <li><a href="#craft-studio" className="nav-link">Spec Studio</a></li>
              <li><a href="#wholesale" className="nav-link">Wholesale Supply</a></li>
              <li><a href="#story" className="nav-link">Our 7 Yrs</a></li>
              <li><a href="#locations" className="nav-link">Locations</a></li>
            </ul>
          </nav>

          <div className="nav-actions">
            <button
              className="cart-toggle-btn"
              onClick={() => setIsCartOpen(true)}
              title="View Reserved Bakes"
            >
              <span className="cart-icon">🧺</span>
              <span className="cart-count-badge">{cartCount}</span>
            </button>

            <a href="#daily-shelf" className="btn btn-secondary">Visit Shop</a>
            <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>
              Wholesale Inquiry
            </button>
            <button
              className="mobile-menu-toggle"
              onClick={() => setMobileDrawerOpen(true)}
              aria-label="Toggle Navigation Menu"
            >
              ☰
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div className={`mobile-nav-drawer ${mobileDrawerOpen ? 'active' : ''}`}>
        <div className="mobile-nav-header">
          <div className="logo">
            <div className="logo-icon">C</div>
            <span className="logo-name">Cornerstone</span>
          </div>
          <button
            className="mobile-nav-close"
            onClick={() => setMobileDrawerOpen(false)}
            aria-label="Close menu"
          >
            &times;
          </button>
        </div>
        <ul className="mobile-nav-links">
          <li><a href="#hero" className="mobile-nav-link" onClick={() => setMobileDrawerOpen(false)}>Home</a></li>
          <li><a href="#daily-shelf" className="mobile-nav-link" onClick={() => setMobileDrawerOpen(false)}>Daily Shelf</a></li>
          <li><a href="#craft-studio" className="mobile-nav-link" onClick={() => setMobileDrawerOpen(false)}>Spec Studio</a></li>
          <li><a href="#wholesale" className="mobile-nav-link" onClick={() => setMobileDrawerOpen(false)}>Wholesale Supply</a></li>
          <li><a href="#story" className="mobile-nav-link" onClick={() => setMobileDrawerOpen(false)}>Our 7 Yrs</a></li>
          <li><a href="#locations" className="mobile-nav-link" onClick={() => setMobileDrawerOpen(false)}>Locations</a></li>
        </ul>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '2rem' }}>
          <button
            className="btn btn-primary"
            onClick={() => {
              setMobileDrawerOpen(false);
              setIsModalOpen(true);
            }}
          >
            Request Chef Sample Box
          </button>
        </div>
      </div>
    </>
  );
}
