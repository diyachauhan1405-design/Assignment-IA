'use client';

import React from 'react';
import { useBakery } from '@/context/BakeryContext';

export default function LocationsSection() {
  const { setIsModalOpen, showToast } = useBakery();

  return (
    <section className="locations-section section-padding" id="locations">
      <div className="container">
        <div className="section-header">
          <span className="badge badge-amber">Our Bakeries</span>
          <h2 className="section-title">Two Locations. One Hearth.</h2>
          <p className="section-subtitle">Visit our original corner home or get ready for our new Eastside flagship location.</p>
        </div>

        <div className="locations-grid">
          {/* Location 1 */}
          <div className="location-card featured">
            <span className="badge badge-terracotta loc-badge">The Original Corner</span>
            <h3 className="loc-title heading-serif">Oakwood Corner Bakery</h3>
            <p style={{ color: 'var(--color-muted)', fontSize: '0.95rem' }}>
              Our original neighbourhood home. Walk in for fresh daily bakes, hot espresso, and warm conversation.
            </p>

            <ul className="loc-details-list">
              <li>📍 <strong>Address:</strong> 742 Oakwood Avenue (Corner of 4th)</li>
              <li>⏰ <strong>Hours:</strong> Tue - Sun: 7:00 AM – 3:00 PM (Or until sold out)</li>
              <li>📞 <strong>Phone:</strong> (555) 382-7231</li>
              <li>🥖 <strong>Bakes:</strong> Full Daily Shelf, Coffee, Retail Sourdough</li>
            </ul>

            <div style={{ marginTop: 'auto', paddingTop: '1rem' }}>
              <button
                className="btn btn-secondary"
                onClick={() => showToast('📍 742 Oakwood Ave copied to clipboard!')}
              >
                Get Directions
              </button>
            </div>
          </div>

          {/* Location 2 */}
          <div className="location-card coming-soon">
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              <span className="badge badge-amber loc-badge">Location #2</span>
              <span className="badge badge-sage loc-badge">Opening Fall 2026</span>
            </div>
            <h3 className="loc-title heading-serif">Eastside Bakery & Wholesale Hub</h3>
            <p style={{ color: 'var(--color-muted)', fontSize: '0.95rem' }}>
              Our expanded production facility and retail cafe designed to support our restaurant partners and Eastside neighbours.
            </p>

            <ul className="loc-details-list">
              <li>📍 <strong>Address:</strong> 120 Market Square, Eastside District</li>
              <li>⏰ <strong>Wholesale:</strong> 5:00 AM - 2:00 PM (Daily Deliveries)</li>
              <li>☕️ <strong>Retail Cafe:</strong> Opening October 2026</li>
              <li>🚚 <strong>Hub:</strong> Wholesale Tasting Room & Chef Pickups</li>
            </ul>

            <div style={{ marginTop: 'auto', paddingTop: '1rem' }}>
              <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>
                Request Eastside Preview Tour
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
