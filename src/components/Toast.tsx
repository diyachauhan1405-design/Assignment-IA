'use client';

import React from 'react';
import { useBakery } from '@/context/BakeryContext';

export default function Toast() {
  const { toastMessage } = useBakery();

  if (!toastMessage) return null;

  return (
    <div className="toast-notification active" id="toastNotification">
      <span className="toast-icon">✨</span>
      <span>{toastMessage}</span>
    </div>
  );
}
