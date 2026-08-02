'use client';

import React from 'react';
import Image from 'next/image';
import { useBakery } from '@/context/BakeryContext';

export default function Hero() {
  const { setIsModalOpen } = useBakery();

  return (
    <section className="hero" id="hero">
      <div className="container hero-grid">
        <div className="hero-content">
          <div className="hero-badge-row">
            <span className="badge badge-terracotta">🌾 7 Years on the Corner</span>
            <span className="badge badge-amber">📍 Location #2 Opening</span>
          </div>
          <h1 className="hero-title">
            Baked from <em>scratch.</em><br />
            Remembered by <em>name.</em>
          </h1>
          <p className="hero-subtitle">
            Seven years on the neighbourhood corner crafting slow-fermented country sourdough, 84-layer laminated butter pastries, and seasonal bakes. Now supplying nearby restaurants & cafes with daily morning loaf drops.
          </p>

          <div className="hero-cta-group">
            <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>
              <span>Wholesale Partnering</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>
            <a href="#daily-shelf" className="btn btn-secondary">Explore Today's Shelf</a>
          </div>

          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-num">7 Yrs</span>
              <span className="stat-label">On the Corner</span>
            </div>
            <div className="stat-item">
              <span className="stat-num">36 Hr</span>
              <span className="stat-label">Cold Fermentation</span>
            </div>
            <div className="stat-item">
              <span className="stat-num">14+</span>
              <span className="stat-label">Restaurant Partners</span>
            </div>
          </div>
        </div>

        <div className="hero-visual-card">
          <Image
            src="/assets/sourdough_hero.png"
            alt="Slow Fermented Country Sourdough Loaf by Cornerstone Bakery"
            width={600}
            height={520}
            className="hero-img"
            priority
            sizes="(max-width: 992px) 100vw, 600px"
          />
          <div className="hero-floating-badge">
            <span>🔥 Baked Fresh Daily</span>
          </div>
          <div className="hero-img-overlay">
            <div className="hero-overlay-text">
              <strong>Signature Country Loaf</strong>
              <span>36-hr wild starter 'Barnaby' • Blistered caramelized crust</span>
            </div>
            <span className="badge badge-terracotta">$9.50</span>
          </div>
        </div>
      </div>
    </section>
  );
}
