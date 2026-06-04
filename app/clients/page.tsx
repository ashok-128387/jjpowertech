import { Star, Zap, Layers, Building2, FlaskConical, Leaf, Fuel, Quote, CheckCircle2, Users, Trophy, Clock } from 'lucide-react';

const stats = [
  { icon: Users, value: '100+', label: 'Happy Clients' },
  { icon: Trophy, value: '500+', label: 'Projects Done' },
  { icon: CheckCircle2, value: '25+', label: 'Years Serving' },
  { icon: Clock, value: '24/7', label: 'Support' },
];

const clientLogos = [
  '/client logo/WhatsApp Image 2026-06-04 at 3.28.58 PM.jpeg',
  '/client logo/WhatsApp Image 2026-06-04 at 3.29.11 PM.jpeg',
  '/client logo/WhatsApp Image 2026-06-04 at 3.29.25 PM.jpeg',
  '/client logo/WhatsApp Image 2026-06-04 at 3.29.41 PM.jpeg',
  '/client logo/WhatsApp Image 2026-06-04 at 3.30.02 PM.jpeg',
  '/client logo/WhatsApp Image 2026-06-04 at 3.30.10 PM.jpeg',
  '/client logo/WhatsApp Image 2026-06-04 at 3.30.26 PM.jpeg',
  '/client logo/WhatsApp Image 2026-06-04 at 3.30.33 PM.jpeg',
  '/client logo/WhatsApp Image 2026-06-04 at 3.31.00 PM.jpeg',
  '/client logo/WhatsApp Image 2026-06-04 at 3.31.12 PM.jpeg',
  '/client logo/WhatsApp Image 2026-06-04 at 3.31.19 PM.jpeg',
  '/client logo/WhatsApp Image 2026-06-04 at 3.31.36 PM.jpeg',
  '/client logo/WhatsApp Image 2026-06-04 at 3.32.03 PM.jpeg',
  '/client logo/WhatsApp Image 2026-06-04 at 3.32.19 PM.jpeg',
  '/client logo/WhatsApp Image 2026-06-04 at 3.32.27 PM.jpeg',
  '/client logo/WhatsApp Image 2026-06-04 at 3.32.34 PM.jpeg',
  '/client logo/WhatsApp Image 2026-06-04 at 3.32.40 PM.jpeg',
  '/client logo/WhatsApp Image 2026-06-04 at 3.32.53 PM.jpeg',
  '/client logo/WhatsApp Image 2026-06-04 at 3.33.01 PM.jpeg',
  '/client logo/WhatsApp Image 2026-06-04 at 3.33.40 PM.jpeg',
  '/client logo/WhatsApp Image 2026-06-04 at 3.33.48 PM.jpeg',
  '/client logo/WhatsApp Image 2026-06-04 at 3.36.47 PM.jpeg',
];

const sectors = [
  { icon: Zap, label: 'Power Generation', count: '6+ clients' },
  { icon: Layers, label: 'Steel', count: '4+ clients' },
  { icon: Building2, label: 'Cement', count: '3+ clients' },
  { icon: FlaskConical, label: 'Aluminium', count: '3+ clients' },
  { icon: Leaf, label: 'Paper & Sugar', count: '2+ clients' },
  { icon: Fuel, label: 'Petrochemical', count: '2+ clients' },
];

const clients = [
  { name: 'NTPC', sector: 'Power Generation', color: '#1d4ed8' },
  { name: 'BHEL', sector: 'Heavy Engineering', color: '#0369a1' },
  { name: 'Reliance', sector: 'Petrochemical', color: '#0f766e' },
  { name: 'Tata Power', sector: 'Power Generation', color: '#1e40af' },
  { name: 'Adani Power', sector: 'Power Generation', color: '#0284c7' },
  { name: 'JSW Steel', sector: 'Steel', color: '#b45309' },
  { name: 'Vedanta', sector: 'Mining & Metals', color: '#7c3aed' },
  { name: 'Hindalco', sector: 'Aluminium', color: '#0891b2' },
  { name: 'ACC Cement', sector: 'Cement', color: '#65a30d' },
  { name: 'UltraTech', sector: 'Cement', color: '#16a34a' },
  { name: 'Birla Group', sector: 'Conglomerate', color: '#dc2626' },
  { name: 'ITC Limited', sector: 'FMCG & Paper', color: '#9333ea' },
  { name: 'Balco', sector: 'Aluminium', color: '#0369a1' },
  { name: 'NALCO', sector: 'Aluminium', color: '#0891b2' },
  { name: 'SAIL', sector: 'Steel', color: '#b45309' },
  { name: 'Monnet Ispat', sector: 'Steel', color: '#92400e' },
  { name: 'Raipur Alloys', sector: 'Steel', color: '#78350f' },
  { name: 'CG Power', sector: 'Power Generation', color: '#1d4ed8' },
];

const testimonials = [
  {
    name: 'Plant Manager',
    company: 'Steel Plant, Raipur',
    initials: 'PM',
    text: 'JJ Power Tech responded within hours to our emergency turbine breakdown. Their team resolved the issue overnight and got us back online. Exceptional service!',
  },
  {
    name: 'Maintenance Head',
    company: 'Cement Plant, CG',
    initials: 'MH',
    text: 'We have been working with JJ Power Tech for over 10 years. Their expertise in generator overhauling is unmatched. Highly recommended.',
  },
  {
    name: 'Operations Director',
    company: 'Power Plant, Odisha',
    initials: 'OD',
    text: 'The dry ice blasting service they provided for our generator windings was outstanding. Clean, efficient, and no downtime. Will use again.',
  },
];

export default function Clients() {
  return (
    <div style={{ backgroundColor: '#F0F4FF' }} className="min-h-screen">

      {/* ── Hero Header ── */}
      <div style={{ background: 'linear-gradient(135deg, #002290 0%, #001a6e 100%)' }} className="relative py-20 text-white text-center overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, white 1px, transparent 1px), radial-gradient(circle at 80% 20%, white 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
        <div className="relative">
          <span className="inline-block bg-white/20 border border-white/30 text-white text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">Trusted By Industry Leaders</span>
          <h1 className="text-4xl md:text-6xl font-extrabold mb-4">Our Clients</h1>
          <p className="text-blue-100 max-w-xl mx-auto text-lg">Serving India's leading power plants, steel mills, cement plants, and industrial facilities for 25+ years</p>
        </div>
      </div>

      {/* ── Stats Banner ── */}
      <div className="max-w-5xl mx-auto px-4 -mt-8 relative z-10 mb-16">
        <div className="bg-white rounded-2xl shadow-xl border border-blue-100 grid grid-cols-2 md:grid-cols-4 divide-x divide-orange-100">
          {stats.map(({ icon: Icon, value, label }, i) => (
            <div key={i} className="flex flex-col items-center py-6 px-4 text-center">
              <div style={{ backgroundColor: 'rgba(0,34,144,0.08)' }} className="w-10 h-10 rounded-xl flex items-center justify-center mb-2">
                <Icon size={18} style={{ color: '#002290' }} />
              </div>
              <p className="text-2xl font-extrabold text-gray-900">{value}</p>
              <p className="text-gray-400 text-xs mt-0.5">{label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ── Sectors ── */}
        <div className="mb-20">
          <div className="text-center mb-10">
            <span style={{ color: '#002290' }} className="font-semibold text-sm uppercase tracking-widest">Industries We Serve</span>
            <h2 className="text-3xl font-extrabold text-gray-900 mt-2">Sectors We Cover</h2>
            <p className="text-gray-500 mt-2 max-w-lg mx-auto">Trusted across India's most demanding industrial sectors</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {sectors.map(({ icon: Icon, label, count }, i) => (
              <div key={i} className="bg-white rounded-2xl p-5 border border-blue-100 shadow-sm hover:shadow-lg hover:border-[#002290] transition group text-center cursor-default">
                <div style={{ backgroundColor: 'rgba(0,34,144,0.08)' }} className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:bg-[#002290] transition">
                  <Icon size={20} style={{ color: '#002290' }} className="group-hover:text-white transition" />
                </div>
                <p className="font-bold text-gray-900 text-sm leading-tight">{label}</p>
                <p className="text-xs mt-1 font-medium" style={{ color: '#002290' }}>{count}</p>
              </div>
            ))}
          </div>
        </div>



        {/* ── Client Logos ── */}
        <div className="mb-20">
          <div className="text-center mb-10">
            <span style={{ color: '#002290' }} className="font-semibold text-sm uppercase tracking-widest">Our Network</span>
            <h2 className="text-3xl font-extrabold text-gray-900 mt-2">Clients We Serve</h2>
          </div>
          <div className="bg-white rounded-3xl border border-blue-100 shadow-sm p-6 md:p-8">
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3 md:gap-4">
              {clientLogos.map((src, i) => (
                <div key={i} className="group bg-gray-50 rounded-xl border border-blue-100/40 p-2 flex items-center justify-center aspect-[4/3] hover:border-[#002290]/30 hover:shadow-md hover:bg-white transition-all duration-300">
                  <img src={src} alt={`Client ${i + 1}`} className="max-w-[85%] max-h-[85%] object-contain group-hover:scale-105 transition-transform duration-300" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Testimonials ── */}
        <div className="mb-16">
          <div className="text-center mb-10">
            <span style={{ color: '#002290' }} className="font-semibold text-sm uppercase tracking-widest">Testimonials</span>
            <h2 className="text-3xl font-extrabold text-gray-900 mt-2">What Our Clients Say</h2>
            <p className="text-gray-500 mt-2">Real feedback from the plants we've served</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map(({ name, company, initials, text }, i) => (
              <div key={i} className="bg-white rounded-3xl p-8 border border-blue-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all flex flex-col">
                {/* Quote icon */}
                <div style={{ backgroundColor: 'rgba(0,34,144,0.08)' }} className="w-10 h-10 rounded-xl flex items-center justify-center mb-5">
                  <Quote size={18} style={{ color: '#002290' }} />
                </div>
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, j) => <Star key={j} size={13} style={{ color: '#002290' }} fill="#002290" />)}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed flex-1 mb-6">"{text}"</p>
                {/* Author */}
                <div style={{ borderTopColor: 'rgba(0,34,144,0.15)' }} className="border-t pt-5 flex items-center gap-3">
                  <div style={{ background: 'linear-gradient(135deg, #002290, #001a6e)' }} className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm shrink-0">
                    {initials}
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 text-sm">{name}</p>
                    <p className="text-xs" style={{ color: '#002290' }}>{company}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── CTA Banner ── */}
        <div style={{ background: 'linear-gradient(135deg, #002290, #001a6e)', boxShadow: '0 20px 60px rgba(0,34,144,0.25)' }} className="rounded-3xl p-10 md:p-14 text-white text-center mb-16">
          <h2 className="text-3xl font-extrabold mb-3">Join Our Growing Client Family</h2>
          <p className="text-blue-100 max-w-xl mx-auto mb-8">Trusted by 100+ companies across India. Let us handle your turbine & generator needs with the same excellence.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:+918660107819" className="inline-flex items-center justify-center gap-2 bg-white font-bold px-8 py-3.5 rounded-xl hover:opacity-90 transition text-base" style={{ color: '#002290' }}>
              📞 Call: +91 8660107819
            </a>
            <a href="mailto:mktg@jjpowertech.in" className="inline-flex items-center justify-center gap-2 border-2 border-white/50 text-white font-bold px-8 py-3.5 rounded-xl hover:bg-white/10 transition text-base">
              ✉ mktg@jjpowertech.in
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}
