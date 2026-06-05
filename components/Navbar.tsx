'use client';
import { useState, useRef } from 'react';
import { Menu, X, Phone, Mail, Clock, ChevronDown, Settings, Zap, CircuitBoard } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const spareSubMenu = [
  { href: '/spares/instrumentation', label: 'Instrumentation Engineering', icon: Settings, desc: 'Valves, transmitters & sensors' },
  { href: '/spares/generator',       label: 'Generator Spare Parts',       icon: Zap,          desc: 'Bearings, brushes & seals' },
  { href: '/spares/electrical',      label: 'Electrical',                  icon: CircuitBoard, desc: 'AVR, relays & panels' },
];

const links = [
  { href: '/',        label: 'Home' },
  { href: '/about',   label: 'About Us' },
  { href: '/services',label: 'Services' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [sparesOpen, setSparesOpen] = useState(false);
  const [mobileSparesOpen, setMobileSparesOpen] = useState(false);
  const path = usePathname();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const isSpares = path.startsWith('/spares');

  return (
    <>
      {/* ── Top bar ── */}
      <div style={{ background: 'linear-gradient(90deg, #001a6e, #002290, #001a6e)' }} className="text-white text-xs py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-1">
          <span className="flex items-center gap-1.5 font-medium"><Clock size={12} /> 24/7 Emergency Support Available</span>
          <div className="flex items-center gap-5">
            <a href="tel:+918660107819" className="flex items-center gap-1.5 hover:underline font-medium"><Phone size={12} /> +91 8660107819</a>
            <span className="opacity-40">|</span>
            <a href="mailto:mktg@jjpowertech.in" className="flex items-center gap-1.5 hover:underline font-medium"><Mail size={12} /> mktg@jjpowertech.in</a>
          </div>
        </div>
      </div>

      {/* ── Main Nav ── */}
      <nav className="sticky top-0 z-50 bg-white border-b-2 border-blue-100 shadow-md">
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-10 xl:px-14">
          <div className="flex justify-between items-center h-20 sm:h-24">

            {/* ── Logo + Brand ── */}
            <Link href="/" className="flex items-center gap-2 min-w-0 -ml-1" onClick={() => setOpen(false)}>
              <div className="relative shrink-0">
                <Image src="/logo.webp" alt="JJ Power Tech" width={240} height={80} className="h-14 sm:h-20 w-auto object-contain" priority />
              </div>
              <div className="border-l-2 border-blue-100 pl-2 min-w-0">
                <span className="font-extrabold text-xl sm:text-4xl leading-none block tracking-tight" style={{ color: '#002290', fontFamily: 'Georgia, "Times New Roman", serif' }}>
                  JJ POWER TECH.
                </span>
                <span className="hidden sm:block text-base font-semibold tracking-wide mt-1 italic underline text-gray-900" style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}>
                  We are the doctors for your steam TURBINES and Generator&apos;s
                </span>
              </div>
            </Link>

            {/* ── Desktop links ── */}
            <div className="hidden md:flex items-center gap-1">
              {links.map(({ href, label }) => (
                <Link key={href} href={href}
                  className="relative px-4 py-2 text-sm font-semibold rounded-lg transition-all group"
                  style={path === href ? { color: '#002290' } : { color: '#374151' }}
                >
                  {label}
                  {/* active underline */}
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 rounded-full transition-all duration-300"
                    style={{ backgroundColor: '#002290', width: path === href ? '70%' : '0%' }} />
                  {/* hover underline */}
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 rounded-full transition-all duration-300 opacity-0 group-hover:opacity-100 group-hover:w-[70%]"
                    style={{ backgroundColor: '#002290', width: '0%' }} />
                </Link>
              ))}

              {/* Spare Parts dropdown */}
              <div className="relative" ref={dropdownRef}
                onMouseEnter={() => setSparesOpen(true)}
                onMouseLeave={() => setSparesOpen(false)}
              >
                <Link href="/spares"
                  className="relative flex items-center gap-1 px-4 py-2 text-sm font-semibold rounded-lg transition-all group"
                  style={isSpares ? { color: '#002290' } : { color: '#374151' }}
                >
                  Spare Parts
                  <ChevronDown size={14} className={`transition-transform duration-200 ${sparesOpen ? 'rotate-180' : ''}`} />
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 rounded-full transition-all duration-300"
                    style={{ backgroundColor: '#002290', width: isSpares ? '70%' : '0%' }} />
                </Link>

                {/* Dropdown panel */}
                {sparesOpen && (
                  <div className="absolute top-full -left-16 pt-2 w-max z-50">
                    {/* arrow */}
                    <div className="ml-32 w-3 h-3 bg-white border-l border-t border-blue-100 rotate-45 -mb-1.5 relative z-10" />
                    <div className="bg-white rounded-2xl shadow-2xl border border-blue-100 overflow-hidden">
                      {/* dropdown header */}
                      <div style={{ background: 'linear-gradient(135deg, #002290, #001a6e)' }} className="px-5 py-3">
                        <p className="text-white text-xs font-bold uppercase tracking-widest">Spare Parts Categories</p>
                      </div>
                      <div className="flex gap-0 divide-x divide-orange-100">
                        {spareSubMenu.map(({ href, label, icon: Icon, desc }) => (
                          <Link key={href} href={href} onClick={() => setSparesOpen(false)}
                            className="flex flex-col items-center gap-2.5 px-6 py-5 hover:bg-blue-50 transition group text-center min-w-[160px]"
                          >
                            <div style={{ backgroundColor: 'rgba(0,34,144,0.1)' }}
                              className="w-12 h-12 rounded-2xl flex items-center justify-center group-hover:bg-[#002290] transition-all duration-200 shadow-sm">
                              <Icon size={20} style={{ color: '#002290' }} className="group-hover:text-white transition" />
                            </div>
                            <div>
                              <p className="text-sm font-bold text-gray-800 group-hover:text-[#002290] transition leading-tight">{label}</p>
                              <p className="text-xs text-gray-400 mt-0.5">{desc}</p>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Clients */}
              <Link href="/clients"
                className="relative px-4 py-2 text-sm font-semibold rounded-lg transition-all group"
                style={path === '/clients' ? { color: '#002290' } : { color: '#374151' }}
              >
                Clients
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 rounded-full transition-all duration-300"
                  style={{ backgroundColor: '#002290', width: path === '/clients' ? '70%' : '0%' }} />
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 rounded-full transition-all duration-300 opacity-0 group-hover:opacity-100 group-hover:w-[70%]"
                  style={{ backgroundColor: '#002290', width: '0%' }} />
              </Link>

              {/* Contact Us */}
              <Link href="/contact"
                className="relative px-4 py-2 text-sm font-semibold rounded-lg transition-all group"
                style={path === '/contact' ? { color: '#002290' } : { color: '#374151' }}
              >
                Contact Us
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 rounded-full transition-all duration-300"
                  style={{ backgroundColor: '#002290', width: path === '/contact' ? '70%' : '0%' }} />
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 rounded-full transition-all duration-300 opacity-0 group-hover:opacity-100 group-hover:w-[70%]"
                  style={{ backgroundColor: '#002290', width: '0%' }} />
              </Link>

              {/* Call Now button */}
              <a href="tel:+918660107819"
                style={{ background: 'linear-gradient(135deg, #002290, #001a6e)', boxShadow: '0 4px 15px rgba(0,34,144,0.4)' }}
                className="ml-3 flex items-center gap-2 text-white px-5 py-2.5 rounded-xl text-sm font-bold hover:opacity-90 transition-all hover:shadow-lg hover:-translate-y-0.5"
              >
                <Phone size={14} /> Call Now
              </a>
            </div>

            {/* Hamburger */}
            <button onClick={() => setOpen(!open)}
              className="md:hidden p-2 rounded-xl text-gray-700 hover:bg-blue-50 transition border border-blue-100"
              aria-label="Toggle menu">
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </nav>

      {/* ── Mobile Menu Overlay ── */}
      {open && (
        <div className="fixed inset-0 z-40 md:hidden" onClick={() => setOpen(false)}>
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />
          <div className="absolute top-0 left-0 right-0 bg-white shadow-2xl pt-4 pb-6 px-5" onClick={e => e.stopPropagation()}>

            {/* drawer header */}
            <div className="flex items-center justify-between mb-5 pb-4 border-b border-blue-100 gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <Image src="/logo.webp" alt="JJ Power Tech" width={140} height={48} className="h-12 w-auto object-contain shrink-0" />
                <div className="min-w-0">
                  <p className="font-extrabold text-base leading-tight truncate" style={{ color: '#002290', fontFamily: 'Georgia, "Times New Roman", serif' }}>JJ POWER TECH.</p>
                  <p className="text-xs font-medium italic underline text-gray-900 truncate" style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}>We are the doctors for your steam TURBINES and Generator&apos;s</p>
                </div>
              </div>
              <button onClick={() => setOpen(false)} className="p-1.5 rounded-xl text-gray-500 hover:bg-blue-50 border border-blue-100 transition shrink-0">
                <X size={20} />
              </button>
            </div>

            {/* nav links */}
            <div className="space-y-1 mb-5">
              {links.map(({ href, label }) => (
                <Link key={href} href={href} onClick={() => setOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl font-semibold text-sm transition"
                  style={path === href ? { backgroundColor: 'rgba(0,34,144,0.08)', color: '#002290' } : { color: '#374151' }}>
                  {path === href && <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: '#002290' }} />}
                  {label}
                </Link>
              ))}

              {/* Mobile Spare Parts accordion */}
              <div>
                <button onClick={() => setMobileSparesOpen(!mobileSparesOpen)}
                  className="flex items-center justify-between w-full px-4 py-3 rounded-xl font-semibold text-sm transition"
                  style={isSpares ? { backgroundColor: 'rgba(0,34,144,0.08)', color: '#002290' } : { color: '#374151' }}
                >
                  <span className="flex items-center gap-3">
                    {isSpares && <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: '#002290' }} />}
                    Spare Parts
                  </span>
                  <ChevronDown size={14} className={`transition-transform duration-200 ${mobileSparesOpen ? 'rotate-180' : ''}`} />
                </button>

                {mobileSparesOpen && (
                  <div className="mt-2 grid grid-cols-3 gap-2 px-1 pb-2">
                    {spareSubMenu.map(({ href, label, icon: Icon }) => (
                      <Link key={href} href={href} onClick={() => { setOpen(false); setMobileSparesOpen(false); }}
                        className="flex flex-col items-center gap-1.5 p-3 rounded-xl border border-blue-100 bg-blue-50 hover:bg-blue-100 transition text-center">
                        <div style={{ backgroundColor: 'rgba(0,34,144,0.12)' }} className="w-9 h-9 rounded-xl flex items-center justify-center">
                          <Icon size={16} style={{ color: '#002290' }} />
                        </div>
                        <span className="text-xs font-semibold text-gray-700 leading-tight">{label}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Mobile Clients + Contact */}
              {[{ href: '/clients', label: 'Clients' }, { href: '/contact', label: 'Contact Us' }].map(({ href, label }) => (
                <Link key={href} href={href} onClick={() => setOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl font-semibold text-sm transition"
                  style={path === href ? { backgroundColor: 'rgba(0,34,144,0.08)', color: '#002290' } : { color: '#374151' }}>
                  {path === href && <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: '#002290' }} />}
                  {label}
                </Link>
              ))}
            </div>

            {/* CTA */}
            <a href="tel:+918660107819"
              style={{ background: 'linear-gradient(135deg, #002290, #001a6e)', boxShadow: '0 6px 20px rgba(0,34,144,0.3)' }}
              className="flex items-center justify-center gap-2 text-white font-bold py-3.5 rounded-xl w-full text-sm"
              onClick={() => setOpen(false)}>
              <Phone size={16} /> Call Now: +91 8660107819
            </a>
          </div>
        </div>
      )}
    </>
  );
}
