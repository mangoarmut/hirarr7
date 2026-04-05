import React from 'react';
import { MessageCircle } from 'lucide-react';

interface WhatsAppButtonProps {
  productName: string;
  phoneNumber?: string;
  className?: string;
}

export function WhatsAppButton({ 
  productName, 
  phoneNumber = "905424363403", // Hira İletişim varsayılan numarası
  className = ""
}: WhatsAppButtonProps) {
  // GMB ve No-Cart politikasına uygun dinamik mesaj
  const message = `Merhaba, ${productName} ilanınız için yazıyorum. Stok durumu nedir?`;
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <a 
      href={whatsappUrl} 
      target="_blank" 
      rel="noopener noreferrer"
      className={`flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-4 rounded-xl font-bold transition-all shadow-lg shadow-emerald-500/30 ${className}`}
    >
      <MessageCircle size={24} />
      <span>WhatsApp'tan Bilgi Al</span>
    </a>
  );
}
