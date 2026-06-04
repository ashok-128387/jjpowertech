import { Phone, Mail, MapPin, Clock, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const links = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/services', label: 'Services' },
  { href: '/spares', label: 'Spare Parts' },
  { href: '/clients', label: 'Clients' },
  { href: '/contact', label: 'Contact' },
];

const services = [
  'Steam Turbine Overhauling',
  'Generator Overhauling',
  'Dry Ice Blasting',
  'Electrical Testing',
  'Dynamic Balancing',
  'Spare Parts Supply',
];

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-white">

      {/* ── CTA Strip ── */}
      <div style={{ background: 'linear-gradient(135deg, #002290, #001a6e)' }} className="py-10 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl font-extrabold text-white">Need Emergency Support?</h3>
            <p className="text-blue-100 text-sm mt-1">Our team is available 24/7 for critical turbine & generator breakdowns.</p>
          </div>
          <a
            href="tel:+918660107819"
            className="flex items-center gap-2 bg-white font-bold px-8 py-3.5 rounded-xl hover:opacity-90 transition shrink-0 text-base"
            style={{ color: '#002290' }}
          >
            <Phone size={18} /> Call Now: +91 8660107819
          </a>
        </div>
      </div>

      {/* ── Main Footer ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="mb-5">
              <Image src="/logo.webp" alt="JJ Power Tech" width={180} height={60} className="h-14 w-auto object-contain" />
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-5">
              India's trusted specialists for steam turbine & generator overhauling, maintenance, and spare parts supply. Serving power plants across India since 2000.
            </p>
            <div className="flex items-center gap-2 text-xs text-gray-500 bg-gray-900 rounded-lg px-3 py-2 w-fit">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              24/7 Emergency Response Active
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold text-white mb-5 text-sm uppercase tracking-widest">Our Services</h4>
            <ul className="space-y-2.5">
              {services.map((s) => (
                <li key={s}>
                  <Link href="/services" className="flex items-center gap-2 text-gray-400 text-sm hover:text-white transition group">
                    <ArrowRight size={12} style={{ color: '#002290' }} className="shrink-0 group-hover:translate-x-0.5 transition-transform" />
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-white mb-5 text-sm uppercase tracking-widest">Quick Links</h4>
            <ul className="space-y-2.5">
              {links.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="flex items-center gap-2 text-gray-400 text-sm hover:text-white transition group">
                    <ArrowRight size={12} style={{ color: '#002290' }} className="shrink-0 group-hover:translate-x-0.5 transition-transform" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-white mb-5 text-sm uppercase tracking-widest">Contact Us</h4>
            <ul className="space-y-4">
              <li>
                <a href="tel:+918660107819" className="flex items-start gap-3 group">
                  <div style={{ backgroundColor: 'rgba(0,34,144,0.15)' }} className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 group-hover:bg-[#002290] transition">
                    <Phone size={15} style={{ color: '#002290' }} className="group-hover:text-white transition" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-0.5">Phone</p>
                    <p className="text-sm text-gray-300 font-medium group-hover:text-white transition">+91 8660107819</p>
                  </div>
                </a>
              </li>
              <li>
                <a href="mailto:mktg@jjpowertech.in" className="flex items-start gap-3 group">
                  <div style={{ backgroundColor: 'rgba(0,34,144,0.15)' }} className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 group-hover:bg-[#002290] transition">
                    <Mail size={15} style={{ color: '#002290' }} className="group-hover:text-white transition" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-0.5">Email</p>
                    <p className="text-sm text-gray-300 font-medium group-hover:text-white transition">mktg@jjpowertech.in</p>
                  </div>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3">
                  <div style={{ backgroundColor: 'rgba(0,34,144,0.15)' }} className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0">
                    <MapPin size={15} style={{ color: '#002290' }} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-0.5">Address</p>
                    <p className="text-sm text-gray-300 leading-relaxed">1st Floor High Tech Tower,<br />Agrasen Chowk, Raipur,<br />Chhattisgarh 492001</p>
                  </div>
                </div>
              </li>
              <li>
                <div className="flex items-start gap-3">
                  <div style={{ backgroundColor: 'rgba(0,34,144,0.15)' }} className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0">
                    <Clock size={15} style={{ color: '#002290' }} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-0.5">Working Hours</p>
                    <p className="text-sm text-gray-300">Mon–Sat: 8AM – 8PM</p>
                    <p className="text-xs" style={{ color: '#002290' }}>Emergency: 24/7</p>
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* ── Bottom Bar ── */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-500">
          <p>© 2025 JJ Power Tech. All rights reserved.</p>
          <p className="bg-gray-900 px-3 py-1.5 rounded-lg font-mono">GSTIN: 22AAVFJ4919L1ZT</p>
          <p>
            Designed &amp; Developed by{' '}
            <a href="https://peakinfosolution.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition" style={{ color: '#002290' }}>
              peakinfosolution.com
            </a>
          </p>
        </div>
      </div>

    </footer>
  );
}
