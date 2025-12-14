'use client';
import { useEffect } from 'react';

export default function Toast({ toast, onClose }) {
  useEffect(() => {
    const timer = setTimeout(() => onClose(toast.id), toast.duration || 3000);
    return () => clearTimeout(timer);
  }, [toast.duration, toast.id, onClose]);

  const bg = toast.type === 'success' ? 'bg-green-600' : 'bg-red-600';

  return (
    <div className={`rounded-md shadow-md p-3 mb-3 max-w-sm ${bg} text-white`}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1">
          <div className="font-medium">{toast.type === 'success' ? 'Success' : 'Error'}</div>
          <div className="text-sm">{toast.message}</div>
        </div>
        <button onClick={() => onClose(toast.id)} className="ml-3 font-bold">✕</button>
      </div>
    </div>
  );
}