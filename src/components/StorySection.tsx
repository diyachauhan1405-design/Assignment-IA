'use client';

import React from 'react';
import Image from 'next/image';
import { useBakery } from '@/context/BakeryContext';

export default function StorySection() {
  const { triggerSpotlight } = useBakery();

  return (
    <section className="community-section section-padding" id="story">
      <div className="container">
        <div className="story-grid">
          <div className="story-img-stack">
            <Image
              src="/assets/bakery_corner_storefront.png"
              alt="Cornerstone Bakery Corner Storefront"
              width={500}
              height={480}
              className="story-main-img"
              sizes="(max-width: 992px) 100vw, 500px"
            />
            <div className="story-badge-floating">
              <h4>7 Yrs</h4>
              <p>On the corner of Oakwood & 4th since 2019.</p>
            </div>
          </div>

          <div className="story-content">
            <span className="badge badge-terracotta">Our Craft & Story</span>
            <h2 className="heading-serif">Warmth of the Corner. Confidence of the Craft.</h2>
            <p>
              Cornerstone started seven years ago with one deck oven, a flour-dusted apron, and wild starter named Barnaby. We built this bakery on two simple promises: make everything from scratch with uncompromising patience, and remember every neighbor's name and usual order.
            </p>
            <p>
              As we open our second home in Eastside and welcome regional restaurant partners to our wholesale hearth, those promises haven't changed. Whether you buy one country loaf on Saturday or order 100 baguettes for evening service, you get the exact same craft.
            </p>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginTop: '1.5rem' }}>
              <a href="#locations" className="btn btn-secondary">Visit The Corner</a>
              <span style={{ fontSize: '0.9rem', fontStyle: 'italic', color: 'var(--color-muted)' }}>
                - Head Bakers Marcus & Maya
              </span>
            </div>
          </div>
        </div>

        {/* Testimonials */}
        <div className="testimonials-header">
          <span className="badge badge-sage">Loved by Regulars & Chefs</span>
          <h2 className="section-title" style={{ marginTop: '0.5rem' }}>The Neighbourhood & Kitchen Wall</h2>
          <p style={{ fontSize: '0.95rem', color: 'var(--color-muted)' }}>
            Click on a regular's testimonial below to highlight their favorite bake on our shelf!
          </p>
        </div>

        <div className="testimonials-grid">
          <article className="testimonial-card" onClick={() => triggerSpotlight('bake-cardamom-knot')}>
            <p className="testimonial-quote">
              "They’ve remembered my name and my Saturday cardamom knot order for 5 years. Cornerstone is the beating heart of our street."
            </p>
            <div className="author-row">
              <div className="author-avatar">E</div>
              <div className="author-info">
                <h5>Elena Rostova</h5>
                <p>7-Year Neighbourhood Regular • <em>Cardamom Knot</em></p>
              </div>
            </div>
          </article>

          <article
            className="testimonial-card"
            style={{ borderColor: 'var(--color-terracotta)' }}
            onClick={() => triggerSpotlight('bake-country-sourdough')}
          >
            <p className="testimonial-quote">
              "Switching to Cornerstone sourdough for our dinner bread service transformed our table experience. Crisp crust, resilient crumb, and reliable 6 AM delivery."
            </p>
            <div className="author-row">
              <div className="author-avatar">M</div>
              <div className="author-info">
                <h5>Chef Marcus Thorne</h5>
                <p>Head Chef, The Oak & Laurel Bistro • <em>Country Sourdough</em></p>
              </div>
            </div>
          </article>

          <article className="testimonial-card" onClick={() => triggerSpotlight('bake-croissant')}>
            <p className="testimonial-quote">
              "The 36-hour country loaf is the gold standard. We use their brioche knots for our brunch menu and guests ask where we get them every single day."
            </p>
            <div className="author-row">
              <div className="author-avatar">S</div>
              <div className="author-info">
                <h5>Sarah Chen</h5>
                <p>Owner, Flourish Espresso Bar • <em>Butter Croissant</em></p>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
