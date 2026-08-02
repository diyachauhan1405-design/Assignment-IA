'use client';

import React, { useState, useEffect } from 'react';
import { useBakery } from '@/context/BakeryContext';

export default function WholesaleModal() {
  const { isModalOpen, setIsModalOpen, specNotesPrefill, showToast } = useBakery();

  const [chefName, setChefName] = useState('');
  const [venueName, setVenueName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (specNotesPrefill) {
      setNotes(specNotesPrefill);
    }
  }, [specNotesPrefill]);

  if (!isModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsModalOpen(false);
    showToast(`🍞 Chef Sample Box requested for ${chefName || 'Chef'} at ${venueName || 'your kitchen'}! Our head baker will reach out within 24 hours.`);
    setChefName('');
    setVenueName('');
    setEmail('');
    setPhone('');
    setAddress('');
    setNotes('');
  };

  return (
    <div className="modal-overlay active" onClick={() => setIsModalOpen(false)}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={() => setIsModalOpen(false)} aria-label="Close Modal">
          &times;
        </button>

        <div className="modal-header">
          <span className="badge badge-terracotta">Hospitality & Wholesale</span>
          <h3 className="heading-serif" style={{ marginTop: '0.4rem' }}>Request a Chef Sample Box</h3>
          <p>We'll deliver a complimentary tasting box of our sourdoughs, baguettes, and laminated pastries straight to your kitchen.</p>
        </div>

        <form className="modal-form" onSubmit={handleSubmit}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label htmlFor="chefName" className="form-label">Your Name / Title</label>
              <input
                type="text"
                id="chefName"
                value={chefName}
                onChange={(e) => setChefName(e.target.value)}
                className="form-input"
                placeholder="e.g. Chef Alex Rivera"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="venueName" className="form-label">Restaurant / Cafe Name</label>
              <input
                type="text"
                id="venueName"
                value={venueName}
                onChange={(e) => setVenueName(e.target.value)}
                className="form-input"
                placeholder="e.g. Hearth Bistro"
                required
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label htmlFor="contactEmail" className="form-label">Email Address</label>
              <input
                type="email"
                id="contactEmail"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="form-input"
                placeholder="chef@restaurant.com"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="contactPhone" className="form-label">Phone Number</label>
              <input
                type="tel"
                id="contactPhone"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="form-input"
                placeholder="(555) 000-0000"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="deliveryAddress" className="form-label">Kitchen Delivery Address</label>
            <input
              type="text"
              id="deliveryAddress"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="form-input"
              placeholder="Street address & unit #"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="bakingNotes" className="form-label">Bake Preferences & Spec Notes</label>
            <textarea
              id="bakingNotes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="form-input"
              placeholder="Tell us about your bread service needs (e.g. daily quantity, preferred crumb structure, scoring pattern)..."
            ></textarea>
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '0.5rem' }}>
            Submit Sample Request
          </button>
        </form>
      </div>
    </div>
  );
}
