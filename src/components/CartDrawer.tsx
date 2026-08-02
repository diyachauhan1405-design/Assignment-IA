'use client';

import React, { useState } from 'react';
import { useBakery } from '@/context/BakeryContext';

export default function CartDrawer() {
  const { cart, isCartOpen, setIsCartOpen, updateCartQty, clearCart, showToast } = useBakery();
  const [pickupSlot, setPickupSlot] = useState('8am');

  if (!isCartOpen) return null;

  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const handleConfirmReserve = () => {
    setIsCartOpen(false);
    showToast(`🎉 Daily Reserve Confirmed! Your bakes will be held for pickup during selected window.`);
    clearCart();
  };

  return (
    <div className="cart-drawer-overlay active" onClick={() => setIsCartOpen(false)}>
      <div className="cart-drawer-container" onClick={(e) => e.stopPropagation()}>
        <div className="cart-drawer-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <span style={{ fontSize: '1.5rem' }}>🧺</span>
            <h3 className="heading-serif" style={{ fontSize: '1.4rem' }}>Today's Bake Reserve</h3>
          </div>
          <button className="cart-drawer-close" onClick={() => setIsCartOpen(false)}>
            &times;
          </button>
        </div>

        <p style={{ fontSize: '0.875rem', color: 'var(--color-muted)', marginBottom: '1.5rem' }}>
          Reserve your daily bakes for counter pickup at our Corner store before we sell out.
        </p>

        <div className="cart-items-list">
          {cart.length === 0 ? (
            <div className="empty-cart-msg">
              <p>Your basket is currently empty.</p>
              <span style={{ fontSize: '0.825rem', color: 'var(--color-muted)' }}>
                Click "Reserve Bake" on any item in the Daily Shelf to hold your bake!
              </span>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="cart-item-row">
                <div className="cart-item-info">
                  <strong>{item.name}</strong>
                  <span>${(item.price * item.qty).toFixed(2)} (${item.price.toFixed(2)} ea)</span>
                </div>
                <div className="cart-qty-controls">
                  <button className="cart-qty-btn" onClick={() => updateCartQty(item.id, -1)}>-</button>
                  <span style={{ fontWeight: 700, fontSize: '0.95rem' }}>{item.qty}</span>
                  <button className="cart-qty-btn" onClick={() => updateCartQty(item.id, 1)}>+</button>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="cart-drawer-footer">
            <div className="form-group" style={{ marginBottom: '1rem' }}>
              <label htmlFor="pickupSlot" className="form-label">Select Pickup Window Today</label>
              <select
                id="pickupSlot"
                value={pickupSlot}
                onChange={(e) => setPickupSlot(e.target.value)}
                className="form-select"
                style={{ background: 'var(--bg-primary)', borderColor: 'var(--border-subtle)', color: 'var(--color-espresso)' }}
              >
                <option value="8am">Morning Slot (8:00 AM - 10:30 AM)</option>
                <option value="11am">Midday Slot (11:00 AM - 1:30 PM)</option>
                <option value="2pm">Afternoon Slot (2:00 PM - 3:00 PM)</option>
              </select>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <span style={{ fontWeight: 700, color: 'var(--color-espresso)' }}>Reserve Total:</span>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 700, color: 'var(--color-terracotta)' }}>
                ${totalPrice.toFixed(2)}
              </span>
            </div>

            <button className="btn btn-primary" onClick={handleConfirmReserve} style={{ width: '100%' }}>
              Confirm Daily Reserve
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
