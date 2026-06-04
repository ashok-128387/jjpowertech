'use client';
import { useState } from 'react';
import { Zap, CheckCircle2, Phone, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

const items = ['Slipring Assembly', 'RRA (Diodes, Discharge resistors)', 'DE and NDE white metal bearing bushes', 'Carbon brushes and holders', 'Diodes & PMG', 'Space Heaters', 'Cooler Bundles', 'Machine seals'];

const images = [
  { src: '/spares/gen-01.jpeg', label: 'Diodes' },
  { src: '/spares/gen-02.jpeg', label: 'Cooler Bundle' },
  { src: '/spares/gen-03.jpeg', label: 'Diodes Set' },
  { src: '/spares/gen-04.jpeg', label: 'Labyrinth Seals (BHEL)' },
  { src: '/spares/gen-05.jpeg', label: 'NDE Side Insulation' },
  { src: '/spares/gen-06.jpeg', label: 'Oil Seals' },
  { src: '/spares/gen-07.jpeg', label: 'Rotating Rectifier Assembly' },
  { src: '/spares/gen-08.jpeg', label: 'Carbon Brush & Holder' },
  { src: '/spares/gen-09.jpeg', label: 'Space Heater' },
  { src: '/spares/gen-10.jpeg', label: 'Water Leakage Detector' },
  { src: '/spares/gen-11.jpeg', label: 'White Metal Bearing' },
];

export default function GeneratorSpares() {
  const [lightbox, setLightbox] = useState<string | null>(null);
  return (
    <div style={{ backgroundColor: '#F0F4FF' }} className="min-h-screen">
      <div style={{ background: 'linear-gradient(135deg, #002290, #001a6e)' }} className="py-16 text-white text-center">
        <p className="text-blue-200 text-sm font-semibold uppercase tracking-widest mb-2">Spare Parts</p>
        <h1 className="text-4xl md:text-5xl font-extrabold">Generator Spare Parts</h1>
        <p className="text-blue-100 mt-3 max-w-xl mx-auto">Genuine OEM generator components for reliable power generation</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link href="/spares" className="inline-flex items-center gap-2 text-sm font-semibold mb-8 hover:opacity-80 transition" style={{ color: '#002290' }}>
          <ArrowLeft size={16} /> Back to Spare Parts
        </Link>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-10">
          {items.map((item, i) => (
            <div key={i} className="flex items-center gap-2 bg-white border border-blue-100 rounded-xl px-3 py-2.5 shadow-sm">
              <CheckCircle2 size={13} style={{ color: '#002290' }} className="shrink-0" />
              <span className="text-gray-700 text-xs font-medium leading-tight">{item}</span>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {images.map(({ src, label }, i) => (
            <div key={i} className="relative rounded-2xl overflow-hidden border border-blue-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all group cursor-pointer" onClick={() => setLightbox(src)}>
              <img src={src} alt={label} className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-300" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <p className="absolute bottom-0 left-0 right-0 px-3 py-2 text-white text-xs font-semibold leading-tight">{label}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a href="tel:+918660107819" style={{ backgroundColor: '#002290', boxShadow: '0 8px 24px rgba(0,34,144,0.3)' }} className="inline-flex items-center gap-2 text-white font-bold px-8 py-4 rounded-xl hover:opacity-90 transition">
            <Phone size={18} /> Request Quote: +91 8660107819
          </a>
        </div>
      </div>

      {lightbox && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4" onClick={() => setLightbox(null)}>
          <button className="absolute top-4 right-4 bg-white/20 rounded-full p-2 hover:bg-white/40 transition">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="white" strokeWidth="2" viewBox="0 0 24 24"><path d="M18 6 6 18M6 6l12 12"/></svg>
          </button>
          <img src={lightbox} alt="" className="max-w-full max-h-[90vh] rounded-2xl shadow-2xl object-contain" onClick={e => e.stopPropagation()} />
        </div>
      )}
    </div>
  );
}
