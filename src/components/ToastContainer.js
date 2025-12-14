'use client';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import Toast from './Toast';

export default function ToastContainer({ toasts, removeToast }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    return () => setMounted(false);
  }, []);

  if (!mounted || typeof document === 'undefined') return null;
  const toastRoot = document.getElementById('toast-root');
  if (!toastRoot) return null;

  return createPortal(
    <div style={{ position: 'fixed', top: 16, right: 16, zIndex: 9999 }}>
      {toasts.map((t) => (
        <Toast key={t.id} toast={t} onClose={removeToast} />
      ))}
    </div>,
    toastRoot
  );
}