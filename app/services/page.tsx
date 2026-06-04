import { Wind, Zap, Droplets, CircuitBoard, Settings, Wrench, ChevronRight } from 'lucide-react';

const services = [
  {
    icon: Wind,
    title: 'Steam Turbine Overhauling',
    desc: 'Complete overhaul of all turbine systems ensuring peak performance and reliability.',
    points: ['Governing system & bleed system', 'HP / IP / LP turbine sections', 'Gland sealing system', 'Lubrication & cooling systems', 'Turbine rotor repair & refurbishment', 'Overspeed testing'],
    img: '/work-1.jpeg',
  },
  {
    icon: Zap,
    title: 'Generator Overhauling',
    desc: 'Full generator overhaul from rotor to stator with complete electrical testing.',
    points: ['Rotor & stator overhauling', 'Exciter & slip ring unit', 'Complete electrical testing', 'Generator rotor rewinding', 'HT motor rewinding', 'AVR & control panel analysis'],
    img: '/work-3.jpeg',
  },
  {
    icon: Droplets,
    title: 'Dry Ice Blasting',
    desc: 'Non-abrasive CO₂ cleaning for sensitive industrial equipment without secondary waste.',
    points: ['Generator winding cleaning', 'Turbine blade cleaning', 'Condenser tube cleaning', 'Non-abrasive CO₂ process', 'No secondary waste', 'Industrial equipment cleaning'],
    img: '/work-4.jpeg',
  },
  {
    icon: CircuitBoard,
    title: 'Electrical Testing',
    desc: 'Comprehensive electrical diagnostics for generators, alternators, and control systems.',
    points: ['Generator & alternator testing', 'Relay & control panel troubleshooting', 'Synchronizing panel diagnostics', 'AVR testing & calibration', 'Insulation resistance testing', 'High voltage testing'],
    img: '/work-2.jpeg',
  },
  {
    icon: Settings,
    title: 'Dynamic Balancing',
    desc: 'Precision rotor balancing and overspeed testing for smooth turbine operation.',
    points: ['Turbine rotor balancing', 'Overspeed testing services', 'Vibration analysis', 'Precision alignment', 'Bearing inspection', 'Rotor run-out measurement'],
    img: '/work-5.jpeg',
  },
  {
    icon: Wrench,
    title: 'Spare Parts Supply',
    desc: 'Genuine OEM spare parts for turbines, generators, and boiler systems pan-India.',
    points: ['OEM & genuine spare parts', 'Turbine components', 'Generator spares', 'Boiler instrumentation', 'Fast delivery pan-India', 'Technical support included'],
    img: '/work-1.jpeg',
  },
];

const catalogImages = [
  '/catalog-1.png',
  '/catalog-2.png',
  '/catalog-3.png',
  '/catalog-4.png',
];

export default function Services() {
  return (
    <div style={{ backgroundColor: '#F0F4FF' }} className="min-h-screen">
      {/* Header */}
      <div style={{ background: 'linear-gradient(135deg, #002290, #001a6e)' }} className="py-16 text-white text-center">
        <p className="text-blue-200 text-sm font-semibold uppercase tracking-widest mb-2">What We Do</p>
        <h1 className="text-4xl md:text-5xl font-extrabold">Our Services</h1>
        <p className="text-blue-100 mt-3 max-w-xl mx-auto">End-to-end solutions for turbine and generator maintenance, repair, and overhauling</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">

        {/* Service Cards */}
        <div className="space-y-10 mb-20">
          {services.map(({ icon: Icon, title, desc, points, img }, i) => (
            <div key={i} className={`bg-white rounded-3xl overflow-hidden border border-blue-100 shadow-sm hover:shadow-xl transition-all flex flex-col ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
              <div className="md:w-2/5 h-64 md:h-auto relative overflow-hidden">
                <img src={img} alt={title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-r from-black/30 to-transparent" />
              </div>
              <div className="md:w-3/5 p-8 md:p-10 flex flex-col justify-center">
                <div style={{ backgroundColor: 'rgba(0,34,144,0.1)' }} className="w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                  <Icon size={24} style={{ color: '#002290' }} />
                </div>
                <h2 className="text-2xl font-extrabold text-gray-900 mb-2">{title}</h2>
                <p className="text-gray-500 mb-5">{desc}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {points.map((p, j) => (
                    <div key={j} className="flex items-center gap-2 text-sm text-gray-600">
                      <ChevronRight size={14} style={{ color: '#002290' }} className="shrink-0" />
                      {p}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Product Catalog */}
        <div className="mb-10">
          <div className="text-center mb-10">
            <span style={{ color: '#002290' }} className="font-semibold text-sm uppercase tracking-widest">Our Catalog</span>
            <h2 className="text-3xl font-extrabold text-gray-900 mt-2">Product Catalog</h2>
            <p className="text-gray-500 mt-2">Browse our complete range of products and services</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {catalogImages.map((src, i) => (
              <div key={i} className="bg-white rounded-2xl overflow-hidden border border-blue-100 shadow-sm hover:shadow-lg transition group cursor-pointer">
                <img src={src} alt={`Catalog Page ${i + 1}`} className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-300" />
                <div style={{ borderTopColor: '#002290' }} className="border-t-2 px-4 py-3">
                  <p className="text-sm font-semibold text-gray-700">Catalog Page {i + 1}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Profile */}
        <div className="bg-white rounded-3xl overflow-hidden border-2 shadow-xl" style={{ borderColor: '#002290' }}>
          <div style={{ background: 'linear-gradient(135deg, #002290, #001a6e)' }} className="px-8 py-5">
            <h3 className="text-white font-bold text-xl">JJ Power Tech — Introduction Profile 2025–26</h3>
          </div>
          <img src="/profile.png" alt="Introduction Profile" className="w-full object-cover" />
        </div>
      </div>
    </div>
  );
}
