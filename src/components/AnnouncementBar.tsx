'use client';

import React from 'react';
import { useBakery } from '@/context/BakeryContext';

export default function AnnouncementBar() {
  const { setIsModalOpen } = useBakery();

  return (
    <aside className="announcement-bar" id="announcementBar">
      <span>
        🌾 <strong>7 Years on the Corner!</strong> Location #2 Opening in Eastside & expanding Wholesale Supply.
      </span>
      <button
        onClick={() => setIsModalOpen(true)}
        className="announcement-link"
        style={{ background: 'none', border: 'none', cursor: 'pointer' }}
      >
        Request Chef Sample Box &rarr;
      </button>
    </aside>
  );
}
