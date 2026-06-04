'use client';
import React, { useState, useEffect, useRef } from 'react';
import { Flame, ChevronLeft, ChevronRight, Star, CheckCircle2, Clock, Users, Phone, ArrowRight, Wind, Zap, Droplets, CircuitBoard, Settings, Wrench, ShieldCheck, MapPin, Mail, ChevronRight as CR } from 'lucide-react';
import Link from 'next/link';

const images = [
  { src: '/work-4.jpeg', alt: 'Turbine Work' },
  { src: '/work-3.jpeg', alt: 'Generator Service' },
  { src: '/work-1.jpeg', alt: 'Overhauling' },
  { src: '/work-2.jpeg', alt: 'Maintenance' },
  { src: '/work-5.jpeg', alt: 'Site Work' },
];

const stats = [
  { value: '25+', label: 'Years Experience', icon: Star },
  { value: '500+', label: 'Projects Done', icon: CheckCircle2 },
  { value: '24/7', label: 'Emergency Support', icon: Clock },
  { value: '100+', label: 'Happy Clients', icon: Users },
];

const services = [
  { icon: Wind, title: 'Steam Turbine Overhauling', desc: 'Complete overhaul of HP/IP/LP turbines, governing, gland & lubrication systems.' },
  { icon: Zap, title: 'Generator Overhauling', desc: 'Rotor, stator, exciter, slip ring overhauling with full electrical testing.' },
  { icon: Droplets, title: 'Dry Ice Blasting', desc: 'Non-abrasive CO₂ cleaning for generator windings, turbine blades & condensers.' },
  { icon: CircuitBoard, title: 'Electrical Testing', desc: 'Complete testing of generators, relay panels, AVR & synchronizing systems.' },
  { icon: Settings, title: 'Dynamic Balancing', desc: 'Precision rotor balancing, overspeed testing & vibration analysis.' },
  { icon: Wrench, title: 'Spare Parts Supply', desc: 'Genuine OEM parts for turbines, generators & boiler systems pan-India.' },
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

export default function Home() {
  const [current, setCurrent] = useState(0);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const total = images.length;
  const next = () => setCurrent(p => (p + 1) % total);
  const prev = () => setCurrent(p => (p - 1 + total) % total);
  useEffect(() => {
    timer.current = setInterval(next, 3500);
    return () => { if (timer.current) clearInterval(timer.current); };
  }, []);
  const visible = Array.from({ length: 3 }, (_, i) => images[(current + i) % total]);

  return (
    <div style={{ backgroundColor: '#F0F4FF' }}>

      {/* ── HERO ── */}
      <section className="relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #fff5ee 0%, #ffe8d6 50%, #ffd4b8 100%)' }}>
        {/* decorative circles */}
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-20 -translate-y-1/2 translate-x-1/2" style={{ background: 'radial-gradient(circle, #002290, transparent)' }} />
        <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full opacity-10 translate-y-1/2 -translate-x-1/2" style={{ background: 'radial-gradient(circle, #002290, transparent)' }} />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-0">
          <div className="grid md:grid-cols-2 gap-10 items-center mb-12">
            {/* Left text with bg image */}
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
              {/* Background image */}
              <img src="/WhatsApp Image 2026-06-04 at 3.37.34 PM.jpeg" alt="" className="absolute inset-0 w-full h-full object-cover" />
              {/* Dark overlay */}
              <div className="absolute inset-0 bg-black/82" />

              <div className="relative p-8 md:p-10">
                <div className="inline-flex items-center gap-2 border px-4 py-1.5 rounded-full text-sm font-semibold mb-5 bg-white/15 border-white/30 text-white">
                  <Flame size={14} /> Est. 2000 · Raipur, Chhattisgarh
                </div>

                {/* Brand tags */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {['TRIVENI TURBINES', 'TDPS', 'BHEL', 'SIEMENS', 'ANDRITZ', 'WEG', 'SNM', 'ABB', 'STAMFORD'].map((b, i) => (
                    <span key={i} className="text-xs font-bold px-3 py-1 rounded-full border border-white/30 text-white bg-white/10">{b}</span>
                  ))}
                </div>

                <p className="text-white text-sm leading-relaxed mb-3 drop-shadow-md">
                  We consider ourselves one of the leading spares suppliers and service providers by delivering high-quality contracting services in the market. We owe our success to our hardworking, highly skilled, and committed employees.
                </p>
                <p className="text-white text-sm leading-relaxed mb-3 drop-shadow-md">
                  Our objective is to serve customers to the utmost by providing best-in-class overhauling services, reliable delivery, and excellent after-sales support at competitive market prices. We continue to build our strong reputation for excellence and responsiveness while delivering reliable and tailored solutions to meet customer requirements.
                </p>
                <div className="flex flex-wrap gap-3 mb-5">
                  <p className="text-xs font-extrabold uppercase tracking-widest w-full text-white drop-shadow-md">Our Core Values</p>
                  {['Creativity', 'Reliability', 'Efficiency', 'Quality'].map((v, i) => (
                    <span key={i} className="flex items-center gap-1.5 text-xs font-semibold text-white drop-shadow-md">
                      <span className="w-1.5 h-1.5 rounded-full shrink-0 bg-white" />{v}
                    </span>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row gap-4 mb-8">
                  <a href="tel:+918660107819" style={{ backgroundColor: '#002290', boxShadow: '0 8px 30px rgba(0,34,144,0.35)' }} className="text-white px-8 py-4 rounded-xl font-bold hover:opacity-90 transition text-center text-base">
                    📞 Call: +91 8660107819
                  </a>
                  <Link href="/services" className="border-2 border-white/60 text-white px-8 py-4 rounded-xl font-bold hover:bg-white/10 transition text-center text-base">
                    Explore Services →
                  </Link>
                </div>

                {/* inline stats */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {stats.map(({ value, label, icon: Icon }, i) => (
                    <div key={i} className="bg-white/15 backdrop-blur rounded-2xl p-3 text-center border border-white/20 shadow-sm">
                      <Icon size={16} className="mx-auto mb-1 text-white" />
                      <p className="text-lg font-extrabold text-white">{value}</p>
                      <p className="text-gray-300 text-xs leading-tight">{label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right — featured image */}
            <div className="relative hidden md:block">
              <div className="relative h-[480px] rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                <img src={images[current].src} alt={images[current].alt} className="w-full h-full object-cover transition-all duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <div style={{ backgroundColor: '#002290' }} className="absolute bottom-5 left-5 right-5 rounded-xl px-4 py-3 flex items-center justify-between">
                  <span className="text-white font-semibold text-sm">{images[current].alt}</span>
                  <div className="flex gap-1">
                    {images.map((_, i) => (
                      <button key={i} onClick={() => setCurrent(i)} className="w-2 h-2 rounded-full transition" style={{ backgroundColor: i === current ? 'white' : 'rgba(255,255,255,0.4)' }} />
                    ))}
                  </div>
                </div>
              </div>
              {/* floating badge */}
              <div className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-xl p-4 border border-blue-100">
                <p className="text-2xl font-extrabold" style={{ color: '#002290' }}>25+</p>
                <p className="text-xs text-gray-500 font-medium">Years of<br />Excellence</p>
              </div>
            </div>
          </div>

          {/* Carousel strip */}
          <div className="relative px-10 pb-10">
            <p style={{ color: '#002290' }} className="text-xs font-bold uppercase tracking-widest mb-4 text-center">Our Recent Work</p>
            <div className="hidden md:grid grid-cols-3 gap-4">
              {visible.map((img, i) => (
                <div key={i} className="relative h-52 rounded-2xl overflow-hidden shadow-lg border-2 border-white hover:border-[#002290] transition group">
                  <img src={img.src} alt={img.alt} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <span className="absolute bottom-3 left-3 text-white text-xs font-bold bg-black/30 px-2 py-1 rounded-lg">{img.alt}</span>
                </div>
              ))}
            </div>
            {/* mobile single */}
            <div className="md:hidden relative h-60 rounded-2xl overflow-hidden shadow-lg border-2 border-white">
              <img src={images[current].src} alt={images[current].alt} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <span className="absolute bottom-3 left-3 text-white text-xs font-bold">{images[current].alt}</span>
            </div>
            <button onClick={prev} style={{ backgroundColor: '#002290' }} className="absolute left-0 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full flex items-center justify-center text-white shadow-lg hover:opacity-90 z-10">
              <ChevronLeft size={18} />
            </button>
            <button onClick={next} style={{ backgroundColor: '#002290' }} className="absolute right-0 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full flex items-center justify-center text-white shadow-lg hover:opacity-90 z-10">
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Left — images collage */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="relative h-64 rounded-3xl overflow-hidden shadow-xl border-4 border-white col-span-2">
                <img src="/work-1.jpeg" alt="Turbine Work" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <span className="absolute bottom-4 left-4 text-white font-bold text-sm bg-black/30 px-3 py-1 rounded-lg">Steam Turbine Overhauling</span>
              </div>
              <div className="relative h-48 rounded-3xl overflow-hidden shadow-lg border-4 border-white">
                <img src="/work-3.jpeg" alt="Generator" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <span className="absolute bottom-3 left-3 text-white font-bold text-xs">Generator Service</span>
              </div>
              <div className="relative h-48 rounded-3xl overflow-hidden shadow-lg border-4 border-white">
                <img src="/work-2.jpeg" alt="Maintenance" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <span className="absolute bottom-3 left-3 text-white font-bold text-xs">Maintenance Work</span>
              </div>
            </div>
            {/* floating stat badge */}
            <div className="absolute -bottom-5 -right-5 bg-white rounded-2xl shadow-2xl p-5 border border-blue-100 text-center">
              <p className="text-3xl font-extrabold" style={{ color: '#002290' }}>500+</p>
              <p className="text-xs text-gray-500 font-semibold mt-0.5">Projects<br/>Completed</p>
            </div>
            <div className="absolute -top-5 -left-5 rounded-2xl shadow-2xl p-4 border border-blue-100 text-center" style={{ backgroundColor: '#002290' }}>
              <p className="text-2xl font-extrabold text-white">25+</p>
              <p className="text-xs text-blue-100 font-semibold mt-0.5">Years of<br/>Excellence</p>
            </div>
          </div>

          {/* Right — content */}
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-semibold mb-5" style={{ backgroundColor: 'rgba(0,34,144,0.08)', color: '#002290', border: '1px solid rgba(0,34,144,0.2)' }}>
              <Flame size={14} /> Who We Are
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-5 leading-tight">
              Powering India's Industries<br />
              <span style={{ color: '#002290' }}>Since 2000</span>
            </h2>

            <p className="text-xs font-extrabold uppercase tracking-widest mb-1" style={{ color: '#002290' }}>Our Vision</p>
            <p className="text-gray-600 leading-relaxed mb-5 text-sm">
              24/7 hours support for your emergency, regular maintenance power plant T-G, identify the root cause for the failure and provide rectification in the meantime by ensuring good technical service for smooth operation of power generation.
            </p>

            <p className="text-xs font-extrabold uppercase tracking-widest mb-1" style={{ color: '#002290' }}>Our Mission</p>
            <p className="text-gray-600 text-sm mb-2">We achieve this vision by:</p>
            <ul className="text-gray-600 text-sm leading-relaxed mb-4 space-y-1">
              <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0" style={{ backgroundColor: '#002290' }} />Providing the best quality and range of products from leading manufacturers.</li>
              <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0" style={{ backgroundColor: '#002290' }} />Servicing and maintaining all equipment 24/7 by experienced technicians.</li>
            </ul>

            <div className="bg-blue-50 rounded-2xl border border-blue-100 p-4 mb-6">
              <p className="text-xs font-extrabold uppercase tracking-widest mb-3" style={{ color: '#002290' }}>✦ Complete Solution For Your Power Plant</p>
              <div className="grid grid-cols-2 gap-2">
                {['Steam Turbines', 'Generators', 'Electrical Spares', 'Mechanical Spares', 'Instrumentation Spares'].map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm text-gray-700 font-medium">
                    <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: '#002290' }} />{item}
                  </div>
                ))}
              </div>
            </div>

            {/* highlight cards */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {[
                { icon: ShieldCheck, title: 'ISO Certified', desc: 'Quality assured processes' },
                { icon: Clock, title: '24/7 Support', desc: 'Emergency response always' },
                { icon: Users, title: 'Expert Team', desc: 'Trained engineers on-site' },
                { icon: Star, title: 'Pan-India', desc: 'Service across all states' },
              ].map(({ icon: Icon, title, desc }, i) => (
                <div key={i} className="bg-white rounded-2xl p-4 border border-blue-100 shadow-sm flex items-start gap-3 hover:border-[#002290] hover:shadow-md transition">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: 'rgba(0,34,144,0.1)' }}>
                    <Icon size={16} style={{ color: '#002290' }} />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 text-sm">{title}</p>
                    <p className="text-gray-400 text-xs mt-0.5">{desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-4">
              <Link href="/about" style={{ backgroundColor: '#002290', boxShadow: '0 8px 24px rgba(0,34,144,0.3)' }} className="inline-flex items-center gap-2 text-white px-7 py-3.5 rounded-xl font-bold hover:opacity-90 transition">
                About Us <ArrowRight size={16} />
              </Link>
              <a href="tel:+918660107819" className="inline-flex items-center gap-2 text-gray-700 font-semibold text-sm hover:text-[#002290] transition">
                <Phone size={16} style={{ color: '#002290' }} /> +91 8660107819
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section className="py-4 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span style={{ color: '#002290' }} className="font-semibold text-sm uppercase tracking-widest">What We Do</span>
          <h2 className="text-3xl font-extrabold text-gray-900 mt-2">Our Core Services</h2>
          <p className="text-gray-500 mt-2 max-w-lg mx-auto">End-to-end solutions for turbine and generator maintenance, repair, and overhauling</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            { icon: Wind,  title: 'Steam Turbine Overhauling', desc: 'Complete overhaul of HP/IP/LP turbines, governing, gland & lubrication systems.', img: '/work-1.jpeg' },
            { icon: Zap,   title: 'Generator Overhauling',     desc: 'Standard scope of work during disassembly: (a) De-coupling of generator & noting initial alignment readings. (b) Visual inspection of rotor, stator, cooler, SUN foundation bolt tightness, main stator, exciter stator & PMG; inspection of main rotor, exciter rotor, RRA, diodes, wheel & slip ring; checking cables & winding overhangs. (c) Recording DE & NDE bearing readings, oil seals, main stator & rotor gaps, DBSE of low speed coupling before & after dismantle. (d) Removal of exciter stator with air gap recorded; removal of DE & NDE bearing housing (TOC recorded). (e) Main rotor removal using unique rotor removable tool. (f) Healthiness check of DE & NDE bearing bush by dye penetration test (DP test). (g) Assembly of bearing housing & oil lines, positioning of coupling guards. (h) Alignment of low speed coupling — generator to gear box.',      img: '/work-3.jpeg', video: '/WhatsApp Video 2026-05-30 at 1.39.48 PM.mp4' },
            { icon: Droplets, title: 'Dry Ice Blasting / CO₂ Cleaning of Alternator Main Rotor & Stator', desc: 'CO₂ cleaning & overhauling/servicing: (a) CO₂ cleaning on stator & rotor, exciter field, exciter armature & internal parts; preheating by blowers machine; class F varnishing & applying epoxy gel coating on stator, rotor, exciter field, exciter armature & internal parts; pre-heating @ 90°C for 6 hours.', img: '/work-4.jpeg' },
            { icon: CircuitBoard, title: 'Special Electrical Testing for your Alternator', desc: 'Main Stator: (i) Insulation resistance & PI (Polarization Index). (ii) Winding resistance test. (iii) Partial discharge analysis. (iv) Wedge tightness test. (v) DC Absorption & RTD check. (vi) Digital ELCID test on magnetic core of main stator. (vii) Pole drop test. | Main Rotor: (i) Insulation resistance measurement. (ii) Polarization index. (iii) Winding resistance. (iv) Winding impedance test. (v) RSO Test (Recurrent Surge Oscillograph Test). | Exciter (Armature & Field): (i) Insulation resistance measurement. (ii) DC Winding resistance check. (iii) Checking & inspection of discharge resistor, RRA, diodes forward & reverse values. | Slip Rings: (i) Visual inspection & run out check. (ii) Visual inspection of carbon brushes & its holders.',     img: '/work-2.jpeg', video: '/WhatsApp Video 2026-05-30 at 1.46.12 PM.mp4' },
            { icon: Settings, title: 'Dynamic Balancing',      desc: 'Precision rotor balancing, overspeed testing & vibration analysis.',              img: '/work-5.jpeg' },
            { icon: Wrench,  title: 'Spare Parts Supply',      desc: 'Genuine OEM parts for turbines, generators & boiler systems pan-India.',         img: '/work-1.jpeg' },
          ].map(({ icon: Icon, title, desc, img, video }: { icon: React.ElementType, title: string, desc: string, img: string, video?: string }, i: number) => (
            <div key={i} className="bg-white rounded-2xl border border-blue-100 shadow-sm hover:shadow-xl transition-all group overflow-hidden">
              <div className="relative h-44 overflow-hidden">
                {video ? (
                  <video src={video} autoPlay muted loop playsInline className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                ) : (
                  <img src={img} alt={title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-3 left-3 w-9 h-9 rounded-xl flex items-center justify-center" style={{ backgroundColor: '#002290' }}>
                  <Icon size={18} className="text-white" />
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-bold text-gray-900 mb-2">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-4">{desc}</p>
                <Link href="/services" className="text-xs font-bold flex items-center gap-1 hover:gap-2 transition-all" style={{ color: '#002290' }}>
                  Learn More <CR size={12} />
                </Link>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link href="/services" style={{ borderColor: '#002290', color: '#002290' }} className="inline-flex items-center gap-2 border-2 px-8 py-3 rounded-xl font-bold hover:bg-[#002290] hover:text-white transition">
            View All Services <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* ── CATALOG IMAGES ── */}
      <section className="py-4 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span style={{ color: '#002290' }} className="font-semibold text-sm uppercase tracking-widest">Our Catalog</span>
          <h2 className="text-3xl font-extrabold text-gray-900 mt-2">Product Catalog</h2>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            '/catalog-1.png',
            '/catalog-2.png',
            '/catalog-3.png',
            '/catalog-4.png',
          ].map((src, i) => (
            <div key={i} className="bg-white rounded-2xl overflow-hidden border border-blue-100 shadow-sm hover:shadow-lg transition group">
              <img src={src} alt={`Catalog ${i + 1}`} className="w-full h-72 object-cover group-hover:scale-105 transition-transform duration-300" />
              <div style={{ borderTopColor: '#002290' }} className="border-t-2 px-4 py-3">
                <p className="text-sm font-semibold text-gray-700">Catalog Page {i + 1}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── SPARE PARTS PREVIEW ── */}
      <section className="py-4 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border border-blue-100 shadow-sm p-10 md:p-14">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span style={{ color: '#002290' }} className="font-semibold text-sm uppercase tracking-widest">Components</span>
              <h2 className="text-3xl font-extrabold text-gray-900 mt-2 mb-5">Spare Parts & Components</h2>
              <p className="text-gray-600 leading-relaxed mb-6">Genuine OEM parts for turbines, generators, and boiler systems sourced from trusted manufacturers with full authenticity guarantees.</p>
              <div className="grid grid-cols-2 gap-3 mb-7">
                {['Instrumentation Parts', 'Generator Spares', 'Turbine Spares', 'Boiler Parts', 'Pressure Switches', 'Solenoid Valves', 'Bearing Bushes', 'Carbon Brushes'].map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm text-gray-700">
                    <CheckCircle2 size={14} style={{ color: '#002290' }} />
                    {item}
                  </div>
                ))}
              </div>
              <Link href="/spares" style={{ backgroundColor: '#002290' }} className="inline-flex items-center gap-2 text-white px-6 py-3 rounded-xl font-bold hover:opacity-90 transition text-sm">
                View All Parts <ArrowRight size={16} />
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {images.slice(0, 4).map((img, i) => (
                <div key={i} className="relative h-40 rounded-2xl overflow-hidden shadow-md border border-blue-100 group">
                  <img src={img.src} alt={img.alt} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <span className="absolute bottom-2 left-2 text-white text-xs font-semibold">{img.alt}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── WHY US ── */}
      <section className="py-4 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span style={{ color: '#002290' }} className="font-semibold text-sm uppercase tracking-widest">Why Choose Us</span>
          <h2 className="text-3xl font-extrabold text-gray-900 mt-2">The JJ Advantage</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { icon: Clock, title: '24/7 Emergency', desc: 'Round-the-clock emergency response for critical power plant breakdowns.' },
            { icon: ShieldCheck, title: 'OEM Quality', desc: 'Only genuine OEM parts — no compromises on quality or safety.' },
            { icon: Users, title: 'Expert Team', desc: '25+ years of hands-on turbine and generator engineering experience.' },
            { icon: Star, title: 'Pan-India Reach', desc: 'Rapid deployment to any location across India within hours.' },
          ].map(({ icon: Icon, title, desc }, i) => (
            <div key={i} className="bg-white rounded-2xl p-7 border border-blue-100 shadow-sm hover:shadow-md transition text-center">
              <div style={{ backgroundColor: 'rgba(0,34,144,0.1)' }} className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Icon size={26} style={{ color: '#002290' }} />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">{title}</h3>
              <p className="text-gray-500 text-sm">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── CLIENTS ── */}
      <section className="py-4 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span style={{ color: '#002290' }} className="font-semibold text-sm uppercase tracking-widest">Our Network</span>
          <h2 className="text-3xl font-extrabold text-gray-900 mt-2">Trusted By Industry Leaders</h2>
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
      </section>

      {/* ── CONTACT ── */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span style={{ color: '#002290' }} className="font-semibold text-sm uppercase tracking-widest">Get In Touch</span>
          <h2 className="text-3xl font-extrabold text-gray-900 mt-2">Contact Us</h2>
          <p className="text-gray-500 mt-2">Available 24/7 for emergency support and project inquiries</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">

          {/* Left — form */}
          <div className="bg-white rounded-3xl border border-blue-100 shadow-sm p-8 md:p-10">
            <h3 className="text-xl font-extrabold text-gray-900 mb-6">Send Us a Message</h3>
            <form className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <input type="text" placeholder="Your Name" className="w-full px-4 py-3 border border-blue-100 rounded-xl focus:outline-none focus:border-[#002290] bg-blue-50/40 text-sm" />
                <input type="tel" placeholder="Phone Number" className="w-full px-4 py-3 border border-blue-100 rounded-xl focus:outline-none focus:border-[#002290] bg-blue-50/40 text-sm" />
              </div>
              <input type="email" placeholder="Email Address" className="w-full px-4 py-3 border border-blue-100 rounded-xl focus:outline-none focus:border-[#002290] bg-blue-50/40 text-sm" />
              <select className="w-full px-4 py-3 border border-blue-100 rounded-xl focus:outline-none focus:border-[#002290] bg-blue-50/40 text-sm text-gray-500">
                <option value="">Select Service Required</option>
                <option>Steam Turbine Overhauling</option>
                <option>Generator Overhauling</option>
                <option>Dry Ice Blasting</option>
                <option>Electrical Testing</option>
                <option>Dynamic Balancing</option>
                <option>Spare Parts Supply</option>
                <option>Emergency Support</option>
              </select>
              <textarea placeholder="Describe your requirement..." rows={4} className="w-full px-4 py-3 border border-blue-100 rounded-xl focus:outline-none focus:border-[#002290] bg-blue-50/40 text-sm resize-none" />
              <button type="submit" style={{ backgroundColor: '#002290', boxShadow: '0 8px 24px rgba(0,34,144,0.3)' }} className="w-full text-white font-bold py-4 rounded-xl hover:opacity-90 transition">
                Send Message →
              </button>
            </form>
          </div>

          {/* Right — info */}
          <div className="space-y-5">
            {[
              { icon: Phone,  label: 'Call Us Anytime',  value: '+91 8660107819',          sub: '24/7 Emergency Support', href: 'tel:+918660107819' },
              { icon: Mail,   label: 'Email Us',          value: 'mktg@jjpowertech.in', sub: 'Reply within 2 hours',   href: 'mailto:mktg@jjpowertech.in' },
              { icon: MapPin, label: 'Our Office',        value: '1st Floor High Tech Tower, Agrasen Chowk', sub: 'Raipur, Chhattisgarh 492001', href: '#' },
            ].map(({ icon: Icon, label, value, sub, href }, i) => (
              <a key={i} href={href} className="flex items-center gap-5 bg-white rounded-2xl p-6 border border-blue-100 shadow-sm hover:shadow-md hover:border-[#002290] transition group">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 group-hover:scale-110 transition" style={{ backgroundColor: '#002290' }}>
                  <Icon size={24} className="text-white" />
                </div>
                <div>
                  <p className="text-xs text-gray-400 font-medium mb-0.5">{label}</p>
                  <p className="font-bold text-gray-900">{value}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{sub}</p>
                </div>
              </a>
            ))}

            {/* Emergency CTA */}
            <div style={{ background: 'linear-gradient(135deg, #002290, #001a6e)', boxShadow: '0 12px 40px rgba(0,34,144,0.3)' }} className="rounded-2xl p-7 text-white">
              <div className="flex items-center gap-3 mb-3">
                <Clock size={22} className="text-blue-200" />
                <h3 className="font-extrabold text-lg">Emergency Breakdown?</h3>
              </div>
              <p className="text-blue-100 text-sm mb-5 leading-relaxed">Our emergency response team is available round the clock for critical turbine or generator failures.</p>
              <a href="tel:+918660107819" className="flex items-center justify-center gap-2 bg-white font-bold px-6 py-3 rounded-xl hover:opacity-90 transition" style={{ color: '#002290' }}>
                <Phone size={18} /> Call Now: +91 8660107819
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
