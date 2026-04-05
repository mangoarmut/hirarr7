import React, { useEffect, useState } from 'react';
import { Clock } from 'lucide-react';

export function BusinessHours() {
  const [status, setStatus] = useState<{isOpen: boolean, text: string} | null>(null);

  useEffect(() => {
    // GMB API'den beslenen route'umuza istek atıyoruz
    fetch('/api/business-hours')
      .then(res => res.json())
      .then(data => {
        setStatus({
          isOpen: data.isOpen,
          text: data.text
        });
      })
      .catch(() => setStatus({ isOpen: false, text: "Çalışma saatleri yüklenemedi" }));
  }, []);

  if (!status) {
    return <div className="animate-pulse bg-white/10 h-6 w-48 rounded"></div>;
  }

  return (
    <div className="flex items-center gap-3 text-slate-300">
      <Clock size={18} className={status.isOpen ? "text-emerald-400" : "text-rose-400"} />
      <span className="text-sm font-medium">
        {status.text}
      </span>
    </div>
  );
}
