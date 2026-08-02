'use client';

import React, { useState } from 'react';
import { useBakery } from '@/context/BakeryContext';

export default function CraftStudio() {
  const { setIsModalOpen, setSpecNotesPrefill, showToast } = useBakery();

  const [crumbVal, setCrumbVal] = useState('Airy Open (78% Hydration)');
  const [scoringVal, setScoringVal] = useState('Single Deep Ear Cut');
  const [fermentVal, setFermentVal] = useState("36-Hour Signature ('Barnaby')");
  const [pairingText, setPairingText] = useState('Best for: High-end butter service & olive oil dipping');

  const handleAttachSpec = () => {
    const specNotes = `CUSTOM CHEF SPEC:\n• Crumb: ${crumbVal}\n• Scoring: ${scoringVal}\n• Ferment: ${fermentVal}\n• Kitchen Use: ${pairingText}`;
    setSpecNotesPrefill(specNotes);
    setIsModalOpen(true);
    showToast('🌾 Custom Loaf Spec attached to your sample request form!');
  };

  return (
    <section className="studio-section section-padding" id="craft-studio">
      <div className="container">
        <div className="section-header">
          <span className="badge badge-terracotta">Interactive Craft Lab</span>
          <h2 className="section-title">Design Your Kitchen's Custom Loaf Spec</h2>
          <p className="section-subtitle">
            Whether you're a chef designing a dinner bread service or a regular who loves specific crumb structures, customize your ideal loaf specs below.
          </p>
        </div>

        <div className="studio-grid">
          {/* Controls */}
          <div className="studio-controls-card">
            <h3 className="heading-serif" style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>
              Loaf Parameter Controls
            </h3>

            {/* Crumb */}
            <div className="studio-group">
              <label className="form-label">1. Crumb Hydration & Cell Structure</label>
              <div className="studio-options-grid">
                <button
                  className={`studio-btn ${crumbVal.includes('Airy Open') ? 'active' : ''}`}
                  onClick={() => {
                    setCrumbVal('Airy Open (78% Hydration)');
                    setPairingText('Best for: High-end butter service & olive oil dipping');
                  }}
                >
                  <span>🥐 Open & Airy</span>
                </button>
                <button
                  className={`studio-btn ${crumbVal.includes('Medium Custard') ? 'active' : ''}`}
                  onClick={() => {
                    setCrumbVal('Medium Custard (72% Hydration)');
                    setPairingText('Best for: Sandwiches, tartines & cafe toast service');
                  }}
                >
                  <span>🍞 Medium Custard</span>
                </button>
                <button
                  className={`studio-btn ${crumbVal.includes('Seeded Rye') ? 'active' : ''}`}
                  onClick={() => {
                    setCrumbVal('Dense Seeded Rye (68% Hydration)');
                    setPairingText('Best for: Smoked salmon, cheeses & hearty soups');
                  }}
                >
                  <span>🌱 Seeded Rye</span>
                </button>
              </div>
            </div>

            {/* Scoring */}
            <div className="studio-group">
              <label className="form-label">2. Scoring Art & Crust Caramelization</label>
              <div className="studio-options-grid">
                <button
                  className={`studio-btn ${scoringVal.includes('Single Deep Ear') ? 'active' : ''}`}
                  onClick={() => setScoringVal('Single Deep Ear Cut')}
                >
                  <span>🔪 Deep Ear Cut</span>
                </button>
                <button
                  className={`studio-btn ${scoringVal.includes('Diamond Cross') ? 'active' : ''}`}
                  onClick={() => setScoringVal('Classic Diamond Cross Score')}
                >
                  <span>❖ Diamond Cross</span>
                </button>
                <button
                  className={`studio-btn ${scoringVal.includes('Wheat Stalk') ? 'active' : ''}`}
                  onClick={() => setScoringVal('Artisanal Wheat Stalk Score')}
                >
                  <span>🌾 Wheat Stalk Art</span>
                </button>
              </div>
            </div>

            {/* Fermentation */}
            <div className="studio-group">
              <label className="form-label">3. Starter Fermentation & Tanginess Profile</label>
              <div className="studio-options-grid">
                <button
                  className={`studio-btn ${fermentVal.includes('24-Hour') ? 'active' : ''}`}
                  onClick={() => setFermentVal('24-Hour Mild Ferment')}
                >
                  <span>⏱ 24-Hr Mild</span>
                </button>
                <button
                  className={`studio-btn ${fermentVal.includes('36-Hour') ? 'active' : ''}`}
                  onClick={() => setFermentVal("36-Hour Signature ('Barnaby')")}
                >
                  <span>✨ 36-Hr Signature</span>
                </button>
                <button
                  className={`studio-btn ${fermentVal.includes('48-Hour') ? 'active' : ''}`}
                  onClick={() => setFermentVal('48-Hour Deep Cold Proof')}
                >
                  <span>🔥 48-Hr Bold</span>
                </button>
              </div>
            </div>
          </div>

          {/* Result Card */}
          <div className="studio-preview-card">
            <div className="studio-preview-header">
              <span className="badge badge-amber">Signature Spec</span>
              <h3 className="heading-serif" style={{ fontSize: '1.8rem', color: 'var(--color-white)' }}>
                Custom Chef Loaf Spec
              </h3>
            </div>

            <div className="studio-preview-metrics">
              <div className="spec-metric-item">
                <span className="spec-metric-label">Crumb Structure</span>
                <span className="spec-metric-val">{crumbVal}</span>
              </div>
              <div className="spec-metric-item">
                <span className="spec-metric-label">Scoring & Crust</span>
                <span className="spec-metric-val">{scoringVal}</span>
              </div>
              <div className="spec-metric-item">
                <span className="spec-metric-label">Starter Fermentation</span>
                <span className="spec-metric-val">{fermentVal}</span>
              </div>
            </div>

            <div className="spec-pairing-box">
              <span style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--color-amber-light)', fontWeight: 700 }}>
                Chef Kitchen Recommendation
              </span>
              <p style={{ fontSize: '0.95rem', color: 'var(--color-white)', marginTop: '0.25rem' }}>
                {pairingText}
              </p>
            </div>

            <button className="btn btn-primary" onClick={handleAttachSpec} style={{ width: '100%' }}>
              <span>Attach Spec to Chef Sample Box</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
