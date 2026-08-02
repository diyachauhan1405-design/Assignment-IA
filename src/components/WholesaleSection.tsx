'use client';

import React, { useState } from 'react';
import { useBakery } from '@/context/BakeryContext';

export default function WholesaleSection() {
  const { setIsModalOpen } = useBakery();

  // Route Lookup State
  const [zipInput, setZipInput] = useState('');
  const [zipResult, setZipResult] = useState<{ text: string; isError?: boolean } | null>(null);

  // Estimator State
  const [venueType, setVenueType] = useState('restaurant');
  const [loaves, setLoaves] = useState(75);

  // Accordion State
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const handleZipCheck = () => {
    if (!zipInput.trim()) {
      setZipResult({ text: 'Please enter your restaurant zip code or neighborhood.', isError: true });
      return;
    }
    setZipResult({
      text: `⚡️ Guaranteed 6:00 AM Delivery available in "${zipInput}"! Daily Route #1 (5:45 AM - 6:15 AM Window).`,
      isError: false,
    });
  };

  const calculateEstimate = () => {
    let unitPrice = 7.00;
    if (loaves > 200) unitPrice = 5.80;
    else if (loaves > 100) unitPrice = 6.25;
    else if (loaves > 50) unitPrice = 6.75;

    if (venueType === 'cafe') unitPrice *= 0.95;

    return Math.round(loaves * unitPrice);
  };

  const toggleFaq = (index: number) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  return (
    <section className="wholesale-section section-padding" id="wholesale">
      <div className="container">
        <div className="wholesale-grid">
          {/* Wholesale Info */}
          <div className="wholesale-content">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <span className="badge badge-dark">B2B Hospitality Partners</span>
              <span className="badge badge-amber">6:00 AM Delivery</span>
            </div>
            <h2 className="section-title">Bread Crafted for Your Kitchen</h2>
            <p style={{ color: 'var(--color-light-muted)', fontSize: '1.1rem', lineHeight: '1.6' }}>
              We partner with discerning chefs, bistro owners, and specialty coffee shops who care about bread as much as their main dishes. Guaranteed morning deliveries, custom specs, and zero compromise on slow craft.
            </p>

            <div className="wholesale-features">
              <div className="w-feature-item">
                <div className="w-icon">🥖</div>
                <div className="w-text">
                  <h4>Custom Crust & Crumb Specs</h4>
                  <p>Need a tight crumb for sandwich service or high-hydration open crumb for butter service? We tailor loaf sizing and scoring for your kitchen.</p>
                </div>
              </div>

              <div className="w-feature-item">
                <div className="w-icon">🚚</div>
                <div className="w-text">
                  <h4>Guaranteed 6:00 AM Delivery</h4>
                  <p>Our dedicated delivery drivers bring warm, fragrant loaves straight to your kitchen door before prep begins, 7 days a week.</p>
                </div>
              </div>

              <div className="w-feature-item">
                <div className="w-icon">🧑‍🍳</div>
                <div className="w-text">
                  <h4>Direct Line to Head Baker</h4>
                  <p>No account managers or call centers. You work directly with our baking team for seasonal menu pairings and special events.</p>
                </div>
              </div>
            </div>

            {/* Delivery Lookup */}
            <div className="delivery-lookup-box">
              <h4 className="heading-serif" style={{ color: 'var(--color-white)', fontSize: '1.25rem' }}>
                Check 6:00 AM Delivery Window
              </h4>
              <p style={{ fontSize: '0.875rem', color: 'var(--color-light-muted)', marginBottom: '1rem' }}>
                Enter your restaurant zip code or neighborhood to check route coverage.
              </p>

              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <input
                  type="text"
                  value={zipInput}
                  onChange={(e) => setZipInput(e.target.value)}
                  className="form-input"
                  placeholder="e.g. Oakwood, Downtown, Eastside, 90210"
                  style={{ background: 'rgba(255,255,255,0.08)' }}
                />
                <button className="btn btn-primary" onClick={handleZipCheck}>Check Route</button>
              </div>
              {zipResult && (
                <div
                  style={{
                    marginTop: '0.8rem',
                    fontSize: '0.9rem',
                    fontWeight: 600,
                    color: zipResult.isError ? '#E0734A' : '#F7D08A',
                  }}
                >
                  {zipResult.text}
                </div>
              )}
            </div>
          </div>

          {/* Wholesale Estimator */}
          <div className="wholesale-calc-card">
            <div className="calc-header">
              <h3>Wholesale Estimator</h3>
              <p>Estimate your weekly bread volume and request a complimentary Chef Sample Box.</p>
            </div>

            <div className="form-group">
              <label htmlFor="venueType" className="form-label">Establishment Type</label>
              <select
                id="venueType"
                value={venueType}
                onChange={(e) => setVenueType(e.target.value)}
                className="form-select"
              >
                <option value="restaurant">Bistro / Fine Dining Restaurant</option>
                <option value="cafe">Specialty Cafe & Coffee Shop</option>
                <option value="hotel">Boutique Hotel / Brunch Venue</option>
                <option value="catering">Catering & Events Kitchen</option>
              </select>
            </div>

            <div className="slider-container">
              <div className="slider-header">
                <label htmlFor="weeklyLoaves" className="form-label">Estimated Weekly Loaves / Items</label>
                <span className="slider-value">{loaves} Loaves / wk</span>
              </div>
              <input
                type="range"
                id="weeklyLoaves"
                min="20"
                max="350"
                step="5"
                value={loaves}
                onChange={(e) => setLoaves(parseInt(e.target.value, 10))}
                className="range-slider"
              />
            </div>

            <div className="calc-estimate-box">
              <div>
                <span className="est-label">Estimated Weekly Wholesale Investment</span>
                <div style={{ fontSize: '0.8rem', color: 'var(--color-light-muted)' }}>Includes free daily morning delivery</div>
              </div>
              <div className="est-val">${calculateEstimate()} / wk</div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>
                Request Chef Sample Box
              </button>
              <p style={{ fontSize: '0.775rem', color: 'var(--color-light-muted)', textAlign: 'center' }}>
                Sample Box includes: Country Sourdough, Baguettes, Croissants, and Rye.
              </p>
            </div>
          </div>
        </div>

        {/* FAQ Accordion */}
        <div className="wholesale-faq-container">
          <h3 className="heading-serif" style={{ color: 'var(--color-white)', fontSize: '1.8rem', textAlign: 'center', marginBottom: '2rem' }}>
            Wholesale Partnership FAQs
          </h3>

          <div className="faq-accordion">
            <div className="faq-item">
              <button className={`faq-question ${activeFaq === 0 ? 'active' : ''}`} onClick={() => toggleFaq(0)}>
                <span>What is the minimum order quantity for wholesale delivery?</span>
                <span className="faq-icon">+</span>
              </button>
              <div className={`faq-answer ${activeFaq === 0 ? 'open' : ''}`}>
                <p>Our minimum wholesale order is just 15 loaves per week. We want to support growing cafes and boutique bistros without forcing excessive inventory overhead.</p>
              </div>
            </div>

            <div className="faq-item">
              <button className={`faq-question ${activeFaq === 1 ? 'active' : ''}`} onClick={() => toggleFaq(1)}>
                <span>How do standing orders and order adjustments work?</span>
                <span className="faq-icon">+</span>
              </button>
              <div className={`faq-answer ${activeFaq === 1 ? 'open' : ''}`}>
                <p>You can set a recurring weekly schedule and adjust daily quantities up to 12 hours before delivery (6:00 PM the night prior) via text or our chef portal.</p>
              </div>
            </div>

            <div className="faq-item">
              <button className={`faq-question ${activeFaq === 2 ? 'active' : ''}`} onClick={() => toggleFaq(2)}>
                <span>What is included in the complimentary Chef Sample Box?</span>
                <span className="faq-icon">+</span>
              </button>
              <div className={`faq-answer ${activeFaq === 2 ? 'open' : ''}`}>
                <p>Each sample box contains full-sized loaves of our Country Sourdough, Toasted Seed Rye, Traditional French Baguettes, and hand-laminated Butter Croissants.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
