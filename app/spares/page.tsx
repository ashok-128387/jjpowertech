'use client';
import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { CheckCircle2, ShieldCheck, Phone, Settings, Zap, CircuitBoard } from 'lucide-react';

const tabs = [
  {
    id: 'instrumentation',
    label: 'Instrumentation Engineering',
    icon: Settings,
    items: ['Pressure, Vacuum & Temperature Switches', 'Diaphragm Pressure & Vacuum Switches', 'Differential Pressure & Vacuum Switches', 'Solenoid Valves & Hand Shut-off Valves', 'Flow Switches & Level Switches', "Pressure Transmitters & RTD's", 'Thermocouples & Electrical Contact Gauges', 'Needle Valves & Manifolds'],
    images: [
      { src: '/instrumental/inst-01.jpeg', label: 'Bently Nevada Transducers & Probes' },
      { src: '/instrumental/inst-02.jpeg', label: 'Bently Nevada VSM System' },
      { src: '/instrumental/inst-03.jpeg', label: 'Contacting Relays' },
      { src: '/instrumental/inst-04.jpeg', label: 'Contractors' },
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
    ],
  },
  {
    id: 'generator',
    label: 'Generator Spare Parts',
    icon: Zap,
    items: ['Slipring Assembly', 'RRA (Diodes, Discharge resistors)', 'DE and NDE white metal bearing bushes', 'Carbon brushes and holders', 'Diodes & PMG', 'Space Heaters', 'Cooler Bundles', 'Machine seals'],
    images: [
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
    ],
  },
  {
    id: 'electrical',
    label: 'Electrical',
    icon: CircuitBoard,
    items: ['AVR (Automatic Voltage Regulator)', 'Current Transformers', 'Master Trip Relay', 'Micom Relay', 'NGR (Neutral Grounding Resistor)', 'Load Manager', 'LAVT', 'Panels & Transformers'],
    images: [
      { src: '/ELECTRICAL/elec-01.jpeg', label: 'AVR' },
      { src: '/ELECTRICAL/elec-02.jpeg', label: 'Clamp Meter' },
      { src: '/ELECTRICAL/elec-03.jpeg', label: 'Current Transformer' },
      { src: '/ELECTRICAL/elec-04.jpeg', label: 'LAVT' },
      { src: '/ELECTRICAL/elec-05.jpeg', label: 'Load Manager' },
      { src: '/ELECTRICAL/elec-06.jpeg', label: 'Master Trip Relay' },
      { src: '/ELECTRICAL/elec-07.jpeg', label: 'Micom Relay' },
      { src: '/ELECTRICAL/elec-08.jpeg', label: 'NGR' },
      { src: '/ELECTRICAL/elec-09.jpeg', label: 'Panels' },
      { src: '/ELECTRICAL/elec-10.jpeg', label: 'Megger' },
      { src: '/ELECTRICAL/elec-11.jpeg', label: 'Transformers' },
      { src: '/ELECTRICAL/elec-12.jpeg', label: 'Electrical Equipment' },
      { src: '/ELECTRICAL/elec-13.jpeg', label: 'Electrical Equipment' },
      { src: '/ELECTRICAL/elec-14.jpeg', label: 'Electrical Equipment' },
    ],
  },
];

const workPhotos = [
  { src: '/work-4.jpeg', label: 'Turbine Overhauling' },
  { src: '/work-3.jpeg', label: 'Generator Service' },
  { src: '/work-1.jpeg', label: 'Site Maintenance' },
  { src: '/work-2.jpeg', label: 'Component Repair' },
  { src: '/work-5.jpeg', label: 'Field Work' },
];

function SparesInner() {
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState('instrumentation');
  const [lightbox, setLightbox] = useState<string | null>(null);

  useEffect(() => {
    const tab = searchParams.get('tab');
    if (tab && tabs.find(t => t.id === tab)) setActiveTab(tab);
  }, [searchParams]);

  const active = tabs.find(t => t.id === activeTab)!;

  return (
    <div style={{ backgroundColor: '#F0F4FF' }} className="min-h-screen">

      {/* Header */}
      <div style={{ background: 'linear-gradient(135deg, #002290, #001a6e)' }} className="py-16 text-white text-center">
        <p className="text-blue-200 text-sm font-semibold uppercase tracking-widest mb-2">Components</p>
        <h1 className="text-4xl md:text-5xl font-extrabold">Spare Parts & Components</h1>
        <p className="text-blue-100 mt-3 max-w-xl mx-auto">Genuine OEM parts for turbines, generators, and boiler systems</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">

        {/* ── SUBMENU TABS ── */}
        <div className="mb-12">
          <div className="text-center mb-8">
            <span style={{ color: '#002290' }} className="font-semibold text-sm uppercase tracking-widest">Browse by Category</span>
            <h2 className="text-3xl font-extrabold text-gray-900 mt-2">Our Product Range</h2>
          </div>

          {/* Tab buttons */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center mb-10">
            {tabs.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className="flex items-center gap-2.5 px-6 py-3.5 rounded-xl font-semibold text-sm transition-all"
                style={activeTab === id
                  ? { backgroundColor: '#002290', color: 'white', boxShadow: '0 8px 24px rgba(0,34,144,0.35)' }
                  : { backgroundColor: 'white', color: '#374151', border: '2px solid #fed7aa' }
                }
              >
                <Icon size={16} />
                {label}
              </button>
            ))}
          </div>

          {/* Active tab content */}
          <div className="bg-white rounded-3xl border border-blue-100 shadow-sm overflow-hidden">
            {/* Tab header */}
            <div style={{ background: 'linear-gradient(135deg, #002290, #001a6e)' }} className="px-8 py-5 flex items-center gap-3">
              <active.icon size={22} className="text-white opacity-90" />
              <h3 className="text-white font-extrabold text-xl">{active.label}</h3>
              <span className="ml-auto bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full">
                {active.images.length} Products
              </span>
            </div>

            <div className="p-6 md:p-8">
              {/* Parts checklist */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
                {active.items.map((item, i) => (
                  <div key={i} className="flex items-center gap-2 bg-blue-50 rounded-xl px-3 py-2.5">
                    <CheckCircle2 size={13} style={{ color: '#002290' }} className="shrink-0" />
                    <span className="text-gray-700 text-xs font-medium leading-tight">{item}</span>
                  </div>
                ))}
              </div>

              {/* Photo grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                {active.images.map(({ src, label }, i) => (
                  <div
                    key={i}
                    className="relative rounded-xl overflow-hidden border border-blue-100 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all group cursor-pointer"
                    onClick={() => setLightbox(src)}
                  >
                    <img
                      src={src}
                      alt={label}
                      className="w-full h-36 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                    <p className="absolute bottom-0 left-0 right-0 px-2 py-2 text-white text-xs font-semibold leading-tight">{label}</p>
                    <div className="absolute top-2 right-2 bg-black/40 rounded-full p-1 opacity-0 group-hover:opacity-100 transition">
                      <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" fill="white" viewBox="0 0 24 24"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Work Photos */}
        <div className="mb-16">
          <div className="text-center mb-8">
            <span style={{ color: '#002290' }} className="font-semibold text-sm uppercase tracking-widest">Our Work</span>
            <h2 className="text-3xl font-extrabold text-gray-900 mt-2">Real Projects. Real Results.</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {workPhotos.map(({ src, label }, i) => (
              <div key={i} className="relative rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition group border border-blue-100">
                <img src={src} alt={label} className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-300" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <p className="absolute bottom-0 left-0 right-0 px-4 py-3 text-white text-sm font-bold">{label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* OEM Banner */}
        <div style={{ background: 'linear-gradient(135deg, #002290, #001a6e)', boxShadow: '0 20px 60px rgba(0,34,144,0.25)' }} className="rounded-3xl p-10 md:p-14 text-white text-center">
          <ShieldCheck size={48} className="mx-auto mb-5 opacity-90" />
          <h3 className="text-3xl font-extrabold mb-4">100% Genuine OEM Parts Guaranteed</h3>
          <p className="text-blue-100 max-w-2xl mx-auto mb-8 leading-relaxed">
            We supply complete instrument and electrical testing works with genuine OEM electrical and mechanical spare parts for turbines, generators, and boiler systems. All parts come with full authenticity guarantees.
          </p>
          <a href="tel:+918660107819" className="inline-flex items-center gap-2 bg-white font-bold px-10 py-4 rounded-xl hover:opacity-90 transition text-lg" style={{ color: '#002290' }}>
            <Phone size={20} /> Request Parts Quote
          </a>
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4" onClick={() => setLightbox(null)}>
          <button className="absolute top-4 right-4 text-white bg-white/20 rounded-full p-2 hover:bg-white/40 transition">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="white" strokeWidth="2" viewBox="0 0 24 24"><path d="M18 6 6 18M6 6l12 12"/></svg>
          </button>
          <img src={lightbox} alt="Product" className="max-w-full max-h-[90vh] rounded-2xl shadow-2xl object-contain" onClick={e => e.stopPropagation()} />
        </div>
      )}
    </div>
  );
}

export default function Spares() {
  return (
    <Suspense fallback={<div style={{ backgroundColor: '#F0F4FF' }} className="min-h-screen" />}>
      <SparesInner />
    </Suspense>
  );
}
