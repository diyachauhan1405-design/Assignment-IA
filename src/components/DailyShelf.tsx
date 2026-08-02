'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { useBakery } from '@/context/BakeryContext';

interface BakeItem {
  id: string;
  cardId: string;
  name: string;
  category: 'sourdough' | 'pastry' | 'seasonal';
  price: number;
  priceDisplay: string;
  img: string;
  badge: string;
  badgeClass: string;
  desc: string;
  specs: string[];
}

const items: BakeItem[] = [
  {
    id: 'sourdough-country',
    cardId: 'bake-country-sourdough',
    name: 'Country Sourdough Round',
    category: 'sourdough',
    price: 9.50,
    priceDisplay: '$9.50',
    img: '/assets/sourdough_hero.png',
    badge: 'Best Seller',
    badgeClass: 'badge-terracotta',
    desc: 'Whole wheat blend fermented 36 hours. Deep golden ears, open airy crumb, and a complex subtle tang.',
    specs: ['⏱ 36h Ferment', '🌾 Organic Flour']
  },
  {
    id: 'pastry-croissant',
    cardId: 'bake-croissant',
    name: '84-Layer Butter Croissant',
    category: 'pastry',
    price: 4.75,
    priceDisplay: '$4.75',
    img: '/assets/laminated_pastries.png',
    badge: '84 Layers',
    badgeClass: 'badge-amber',
    desc: 'Laminated Normandy butter dough, double baked for a shatteringly crisp exterior and feathery honeycomb center.',
    specs: ['🧈 Pure Butter', '✨ Hand-Laminated']
  },
  {
    id: 'pastry-knot',
    cardId: 'bake-cardamom-knot',
    name: 'Cardamom & Orange Knot',
    category: 'pastry',
    price: 5.25,
    priceDisplay: '$5.25',
    img: '/assets/laminated_pastries.png',
    badge: 'Morning Favorite',
    badgeClass: 'badge-sage',
    desc: 'Twisted brioche laminated with green cardamom, citrus zest, and finished with pearl sugar crunch.',
    specs: ['🌿 Green Cardamom', '🍊 Fresh Zest']
  },
  {
    id: 'sourdough-rye',
    cardId: 'bake-rye',
    name: 'Toasted Seed Rye',
    category: 'sourdough',
    price: 10.00,
    priceDisplay: '$10.00',
    img: '/assets/wholesale_bread_service.png',
    badge: 'Dense & Earthy',
    badgeClass: 'badge-terracotta',
    desc: 'Packed with toasted sunflower, pumpkin, flax, and sesame seeds. Rich nutty crumb with exceptional shelf life.',
    specs: ['🌱 4-Seed Crust', '🌾 Dark Rye']
  },
  {
    id: 'seasonal-focaccia',
    cardId: 'bake-focaccia',
    name: 'Rosemary & Castelvetrano Focaccia',
    category: 'seasonal',
    price: 7.50,
    priceDisplay: '$7.50',
    img: '/assets/sourdough_hero.png',
    badge: 'Seasonal',
    badgeClass: 'badge-amber',
    desc: 'High-hydration sourdough dimpled with cold-pressed olive oil, buttery Castelvetrano olives, and flaky sea salt.',
    specs: ['🫒 Italian Olives', '🌿 Fresh Herbs']
  },
  {
    id: 'seasonal-galette',
    cardId: 'bake-galette',
    name: 'Orchard Stone Fruit Galette',
    category: 'seasonal',
    price: 6.00,
    priceDisplay: '$6.00',
    img: '/assets/laminated_pastries.png',
    badge: 'Farm Partner',
    badgeClass: 'badge-sage',
    desc: 'Rustically folded sourdough pastry crust filled with seasonal roasted peaches, plums, and almond frangipane.',
    specs: ['🍑 Local Orchard', '🍯 Wild Honey']
  }
];

export default function DailyShelf() {
  const { addToCart, spotlightTarget } = useBakery();
  const [activeTab, setActiveTab] = useState<'all' | 'sourdough' | 'pastry' | 'seasonal'>('all');
  const [countdown, setCountdown] = useState(24 * 60 + 18);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => (prev > 0 ? prev - 1 : 24 * 60));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatCountdown = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `00:${m < 10 ? '0' : ''}${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const filteredItems = activeTab === 'all' ? items : items.filter((i) => i.category === activeTab);

  return (
    <section className="daily-shelf-section section-padding" id="daily-shelf">
      <div className="container">
        <div className="section-header">
          <span className="badge badge-sage">Fresh Daily Shelf</span>
          <h2 className="section-title">Made From Scratch Every Morning</h2>
          <p className="section-subtitle">
            No shortcuts, no commercial additives. Just organic flour, filtered water, natural wild leaven, and patient hands.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="shelf-tabs-nav">
          <button
            className={`shelf-tab-btn ${activeTab === 'all' ? 'active' : ''}`}
            onClick={() => setActiveTab('all')}
          >
            All Fresh Bakes
          </button>
          <button
            className={`shelf-tab-btn ${activeTab === 'sourdough' ? 'active' : ''}`}
            onClick={() => setActiveTab('sourdough')}
          >
            Wild Sourdough
          </button>
          <button
            className={`shelf-tab-btn ${activeTab === 'pastry' ? 'active' : ''}`}
            onClick={() => setActiveTab('pastry')}
          >
            Laminated Pastries
          </button>
          <button
            className={`shelf-tab-btn ${activeTab === 'seasonal' ? 'active' : ''}`}
            onClick={() => setActiveTab('seasonal')}
          >
            Seasonal Shelf
          </button>
        </div>

        {/* Bake Grid */}
        <div className="shelf-grid" id="shelfGrid">
          {filteredItems.map((item) => {
            const isSpotlighted = spotlightTarget === item.cardId;
            return (
              <article
                key={item.id}
                id={item.cardId}
                className={`bake-card animate-fade-in ${isSpotlighted ? 'spotlight-active' : ''}`}
              >
                <div className="bake-img-wrap">
                  <Image
                    src={item.img}
                    alt={item.name}
                    width={400}
                    height={230}
                    style={{ objectFit: 'cover' }}
                    sizes="(max-width: 640px) 100vw, (max-width: 992px) 50vw, 400px"
                  />
                  <span className={`badge ${item.badgeClass} bake-tag`}>{item.badge}</span>
                </div>
                <div className="bake-details">
                  <div className="bake-header-row">
                    <h3 className="bake-title">{item.name}</h3>
                    <span className="bake-price">{item.priceDisplay}</span>
                  </div>
                  <p className="bake-desc">{item.desc}</p>
                  <div className="bake-specs">
                    {item.specs.map((s, idx) => (
                      <span key={idx} className="bake-spec-item">{s}</span>
                    ))}
                  </div>
                  <button
                    className="btn btn-secondary"
                    style={{ marginTop: '1rem', width: '100%' }}
                    onClick={() => addToCart({ id: item.id, name: item.name, price: item.price })}
                  >
                    + Reserve Bake
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Oven Schedule */}
        <div className="oven-schedule-card">
          <div className="oven-header">
            <div className="oven-title-group">
              <div className="pulse-dot"></div>
              <div>
                <h3 className="heading-serif" style={{ fontSize: '1.5rem' }}>Live Oven Drop Tracker</h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--color-muted)' }}>Real-time loaf drops at our Corner location</p>
              </div>
            </div>

            <div className="bake-countdown-box">
              <span style={{ fontSize: '0.775rem', textTransform: 'uppercase', letterSpacing: '0.04em', color: 'var(--color-muted)' }}>
                Next Drop In
              </span>
              <div className="countdown-timer">{formatCountdown(countdown)}</div>
            </div>
          </div>

          <div className="oven-timeline">
            <div className="timeline-slot ready-now">
              <span className="slot-time">07:00 AM</span>
              <div className="slot-bake-name">Country Sourdough</div>
              <span className="slot-status text-terracotta">Out of Oven ✓</span>
            </div>
            <div className="timeline-slot ready-now">
              <span className="slot-time">08:30 AM</span>
              <div className="slot-bake-name">Butter Croissants & Knots</div>
              <span className="slot-status text-terracotta">Out of Oven ✓</span>
            </div>
            <div className="timeline-slot">
              <span className="slot-time">11:00 AM</span>
              <div className="slot-bake-name">Herb Focaccia & Baguettes</div>
              <span className="slot-status text-amber">Baking Now 🔥</span>
            </div>
            <div className="timeline-slot">
              <span className="slot-time">02:30 PM</span>
              <div className="slot-bake-name">Afternoon Snack Bakes</div>
              <span className="slot-status text-muted">Proofing ⏳</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
