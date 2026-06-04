'use client';
import { useState } from 'react';
import { Settings, CheckCircle2, Phone, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

const items = ['Pressure, Vacuum & Temperature Switches', 'Diaphragm Pressure & Vacuum Switches', 'Differential Pressure & Vacuum Switches', 'Solenoid Valves & Hand Shut-off Valves', 'Flow Switches & Level Switches', "Pressure Transmitters & RTD's", 'Thermocouples & Electrical Contact Gauges', 'Needle Valves & Manifolds'];

const images = [
  { src: '/instrumental/inst-01.jpeg', label: 'Bently Nevada Transducers & Probes' },
  { src: '/instrumental/inst-02.jpeg', label: 'Bently Nevada VSM System' },
  { src: '/instrumental/inst-03.jpeg', label: 'Contacting Relays' },
  { src: '/instrumental/inst-05.jpeg', label: 'Control Valve' },
  { src: '/instrumental/inst-06.jpeg', label: 'CPC Converter' },
  { src: '/instrumental/inst-07.jpeg', label: 'DCS' },
  { src: '/instrumental/inst-08.jpeg', label: 'Electro Pneumatic' },
  { src: '/instrumental/inst-09.jpeg', label: 'Electron Matic Positioner' },
  { src: '/instrumental/inst-10.jpeg', label: 'Flow Transmitter' },
  { src: '/instrumental/inst-11.jpeg', label: 'MPU Woodward Make' },
  { src: '/instrumental/inst-12.jpeg', label: 'Pneumatic Cylinder' },
  { src: '/instrumental/inst-13.jpeg', label: 'Pneumatic Fittings & SOVs' },
  { src: '/instrumental/inst-14.jpeg', label: 'Relay Boards' },
  { src: '/instrumental/inst-15.jpeg', label: 'Safety Valve' },
  { src: '/instrumental/inst-16.jpeg', label: 'Shinkawa Proxy & Probes' },
  { src: '/instrumental/inst-17.jpeg', label: 'Shinkawa VMS System' },
  { src: '/instrumental/inst-18.jpeg', label: 'Transmitters' },
  { src: '/instrumental/inst-19.jpeg', label: 'Valves' },
];

export default function Instrumentation() {
  const [lightbox, setLightbox] = useState<string | null>(null);
  return (
    <div style={{ backgroundColor: '#F0F4FF' }} className="min-h-screen">
      <div style={{ background: 'linear-gradient(135deg, #002290, #001a6e)' }} className="py-16 text-white text-center">
        <p className="text-blue-200 text-sm font-semibold uppercase tracking-widest mb-2">Spare Parts</p>
        <h1 className="text-4xl md:text-5xl font-extrabold">Instrumentation Engineering</h1>
        <p className="text-blue-100 mt-3 max-w-xl mx-auto">Precision instrumentation components for turbine & generator systems</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link href="/spares" className="inline-flex items-center gap-2 text-sm font-semibold mb-8 hover:opacity-80 transition" style={{ color: '#002290' }}>
          <ArrowLeft size={16} /> Back to Spare Parts
        </Link>

        {/* Items checklist */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-10">
          {items.map((item, i) => (
            <div key={i} className="flex items-center gap-2 bg-white border border-blue-100 rounded-xl px-3 py-2.5 shadow-sm">
              <CheckCircle2 size={13} style={{ color: '#002290' }} className="shrink-0" />
              <span className="text-gray-700 text-xs font-medium leading-tight">{item}</span>
            </div>
          ))}
        </div>

        {/* Photo grid */}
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
