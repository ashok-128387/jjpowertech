'use client';
import { Phone, Mail, MapPin, Clock, Send, Zap, ShieldCheck, Users, Star } from 'lucide-react';

export default function Contact() {
  return (
    <div style={{ backgroundColor: '#F0F4FF' }} className="min-h-screen">

      {/* ── PAGE HEADER ── */}
      <div style={{ background: 'linear-gradient(135deg, #002290, #001a6e)' }} className="py-16 text-white text-center">
        <span className="inline-block bg-white/15 border border-white/20 text-blue-200 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">Get In Touch</span>
        <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-3">Contact Us</h1>
        <p className="text-blue-200 text-lg max-w-xl mx-auto">Available 24/7 for emergency support and project inquiries across India</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-10">

        {/* ── ROW 1: 4 CONTACT INFO CARDS ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { icon: Phone,  title: 'Call Us',        value: '+91 8660107819',         sub: 'Available 24/7',        href: 'tel:+918660107819' },
            { icon: Mail,   title: 'Email Us',        value: 'mktg@jjpowertech.in', sub: 'Reply within 2 hours',  href: 'mailto:mktg@jjpowertech.in' },
            { icon: MapPin, title: 'Our Office',      value: 'Agrasen Chowk, Raipur',  sub: 'Chhattisgarh – 492001', href: '#' },
            { icon: Clock,  title: 'Business Hours',  value: 'Mon–Sat: 8AM – 8PM',     sub: 'Emergency: 24/7',       href: '#' },
          ].map(({ icon: Icon, title, value, sub, href }, i) => (
            <a key={i} href={href}
              className="bg-white rounded-2xl p-6 border border-blue-100 shadow-sm hover:shadow-md hover:border-[#002290] transition group flex flex-col items-center text-center"
            >
              <div style={{ backgroundColor: 'rgba(0,34,144,0.08)' }}
                className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-[#002290] transition">
                <Icon size={24} style={{ color: '#002290' }} className="group-hover:text-white transition" />
              </div>
              <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-1">{title}</p>
              <p className="font-extrabold text-gray-900 text-sm leading-snug mb-1">{value}</p>
              <p className="text-xs text-gray-400">{sub}</p>
            </a>
          ))}
        </div>

        {/* ── ROW 2: FORM (left) + INFO PANEL (right) ── */}
        <div className="grid lg:grid-cols-2 gap-6">

          {/* FORM CARD */}
          <div className="bg-white rounded-3xl border border-blue-100 shadow-sm overflow-hidden flex flex-col">
            <div style={{ background: 'linear-gradient(135deg, #002290, #001a6e)' }} className="px-8 py-5 flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center">
                <Send size={17} className="text-white" />
              </div>
              <div>
                <h2 className="text-white font-extrabold text-lg">Send Us a Message</h2>
                <p className="text-blue-200 text-xs">We'll get back to you within 2 hours</p>
              </div>
            </div>
            <div className="p-8 flex-1">
              <form className="space-y-5 h-full flex flex-col">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">Full Name</label>
                    <input type="text" placeholder="Your full name"
                      className="w-full px-4 py-3 border-2 border-gray-100 rounded-xl text-sm bg-gray-50 focus:outline-none focus:border-[#002290] transition" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">Phone Number</label>
                    <input type="tel" placeholder="+91 XXXXX XXXXX"
                      className="w-full px-4 py-3 border-2 border-gray-100 rounded-xl text-sm bg-gray-50 focus:outline-none focus:border-[#002290] transition" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">Email Address</label>
                  <input type="email" placeholder="you@company.com"
                    className="w-full px-4 py-3 border-2 border-gray-100 rounded-xl text-sm bg-gray-50 focus:outline-none focus:border-[#002290] transition" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">Company / Plant Name</label>
                  <input type="text" placeholder="Your company or plant name"
                    className="w-full px-4 py-3 border-2 border-gray-100 rounded-xl text-sm bg-gray-50 focus:outline-none focus:border-[#002290] transition" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">Service Required</label>
                  <select className="w-full px-4 py-3 border-2 border-gray-100 rounded-xl text-sm bg-gray-50 text-gray-500 focus:outline-none focus:border-[#002290] transition">
                    <option value="">Select a service</option>
                    <option>Steam Turbine Overhauling</option>
                    <option>Generator Overhauling</option>
                    <option>Dry Ice Blasting</option>
                    <option>Electrical Testing</option>
                    <option>Dynamic Balancing</option>
                    <option>Spare Parts Supply</option>
                    <option>Emergency Support</option>
                  </select>
                </div>
                <div className="flex-1 flex flex-col">
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">Your Message</label>
                  <textarea placeholder="Describe your requirement in detail..." rows={7}
                    className="w-full flex-1 px-4 py-3 border-2 border-gray-100 rounded-xl text-sm bg-gray-50 resize-none focus:outline-none focus:border-[#002290] transition" />
                </div>
                <button type="submit"
                  style={{ background: 'linear-gradient(135deg, #002290, #001a6e)', boxShadow: '0 10px 28px rgba(0,34,144,0.3)' }}
                  className="w-full text-white font-extrabold py-4 rounded-xl hover:opacity-90 transition flex items-center justify-center gap-2 text-base">
                  <Send size={17} /> Send Message
                </button>
              </form>
            </div>
          </div>

          {/* RIGHT INFO PANEL */}
          <div className="flex flex-col gap-5">

            {/* Emergency CTA — grows to fill */}
            <div style={{ background: 'linear-gradient(135deg, #002290, #001a6e)', boxShadow: '0 12px 36px rgba(0,34,144,0.3)' }}
              className="rounded-3xl p-7 text-white flex flex-col flex-1">
              <div className="flex items-center gap-2 mb-3">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-blue-300 text-xs font-bold uppercase tracking-widest">On Standby Now</span>
              </div>
              <h3 className="text-2xl font-extrabold text-white mb-3">Emergency Breakdown?</h3>
              <p className="text-blue-200 text-sm leading-relaxed mb-6">Don't let downtime cost you. Our team responds to critical turbine &amp; generator failures 24/7, anywhere in India.</p>
              <div className="grid grid-cols-2 gap-3 mb-6">
                {[['25+','Years Experience'],['500+','Projects Done'],['100+','Happy Clients'],['24/7','Support Active']].map(([v,l],i)=>(
                  <div key={i} className="bg-white/10 rounded-xl px-4 py-4 border border-white/10">
                    <p className="text-white font-extrabold text-2xl">{v}</p>
                    <p className="text-blue-300 text-xs mt-1">{l}</p>
                  </div>
                ))}
              </div>
              <div className="mt-auto space-y-3">
                <a href="tel:+918660107819"
                  className="flex items-center justify-center gap-2 bg-white font-extrabold px-6 py-3.5 rounded-xl hover:opacity-90 transition text-sm w-full"
                  style={{ color: '#002290' }}>
                  <Phone size={17} /> Call Now: +91 8660107819
                </a>
                <a href="mailto:mktg@jjpowertech.in"
                  className="flex items-center justify-center gap-2 bg-white/10 border border-white/20 text-white font-bold px-6 py-3 rounded-xl hover:bg-white/20 transition text-sm w-full">
                  <Mail size={17} /> mktg@jjpowertech.in
                </a>
              </div>
            </div>

            {/* Business Hours + Company Details side by side */}
            <div className="grid grid-cols-2 gap-5">
              {/* Business Hours */}
              <div className="bg-white rounded-2xl border border-blue-100 shadow-sm overflow-hidden">
                <div className="px-4 py-3 border-b border-blue-50 flex items-center gap-2" style={{ backgroundColor: 'rgba(0,34,144,0.04)' }}>
                  <Clock size={15} style={{ color: '#002290' }} />
                  <h3 className="font-extrabold text-gray-900 text-sm">Hours</h3>
                </div>
                <div className="p-4 space-y-1">
                  {[
                    ['Mon – Sat', '8AM – 8PM', false],
                    ['Sunday',    '10AM – 5PM', false],
                    ['Emergency', '24/7', true],
                  ].map(([day, time, hi], i) => (
                    <div key={i} className={`flex justify-between items-center py-2.5 border-b border-gray-50 last:border-0 rounded-lg px-1 ${hi ? 'bg-blue-50' : ''}`}>
                      <span className="text-gray-500 text-xs font-medium">{day}</span>
                      <span className="text-xs font-extrabold" style={{ color: hi ? '#002290' : '#111827' }}>{time as string}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Company Details */}
              <div className="bg-white rounded-2xl border border-blue-100 shadow-sm overflow-hidden">
                <div className="px-4 py-3 border-b border-blue-50 flex items-center gap-2" style={{ backgroundColor: 'rgba(0,34,144,0.04)' }}>
                  <Star size={15} style={{ color: '#002290' }} />
                  <h3 className="font-extrabold text-gray-900 text-sm">Company</h3>
                </div>
                <div className="p-4 space-y-1">
                  {[
                    ['Company',  'JJ Power Tech'],
                    ['GSTIN',    '22AAVFJ4919L1ZT'],
                    ['Est.',     '2000'],
                    ['Location', 'Raipur, CG'],
                    ['Coverage', 'Pan-India'],
                  ].map(([k, v], i) => (
                    <div key={i} className="flex flex-col py-2 border-b border-gray-50 last:border-0">
                      <span className="text-gray-400 text-xs">{k}</span>
                      <span className="text-gray-900 font-bold text-xs mt-0.5">{v}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* ── ROW 3: FULL-WIDTH MAP CARD ── */}
        <div className="bg-white rounded-3xl border border-blue-100 shadow-sm overflow-hidden">
          <div style={{ background: 'linear-gradient(135deg, #002290, #001a6e)' }} className="px-8 py-5 flex items-center gap-3">
            <MapPin size={18} className="text-white" />
            <div>
              <h2 className="text-white font-extrabold text-lg">Our Location</h2>
              <p className="text-blue-200 text-xs">1st Floor High Tech Tower, Agrasen Chowk, Raipur, CG 492001</p>
            </div>
          </div>
          <div style={{ height: '420px' }}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3718.8!2d81.6296!3d21.2514!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a28dda3e2c0b0b1%3A0x1!2sAgrasen+Chowk%2C+Raipur%2C+Chhattisgarh+492001!5e0!3m2!1sen!2sin!4v1700000000000"
              width="100%" height="100%" style={{ border: 0, display: 'block' }}
              allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"
              title="JJ Power Tech Location"
            />
          </div>
        </div>

        {/* ── ROW 4: 4 WHY US CARDS ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { icon: Zap,         title: 'Fast Response',   desc: 'Emergency calls answered in minutes. We never keep you waiting.' },
            { icon: ShieldCheck, title: 'Expert Engineers', desc: 'Speak directly to senior engineers with 25+ years of field experience.' },
            { icon: Users,       title: 'Free Assessment',  desc: 'We offer a free on-site assessment for all new project inquiries.' },
            { icon: Star,        title: 'Pan-India Reach',  desc: 'We deploy to any state in India within hours of your call.' },
          ].map(({ icon: Icon, title, desc }, i) => (
            <div key={i} className="bg-white rounded-2xl p-7 border border-blue-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all group">
              <div style={{ backgroundColor: 'rgba(0,34,144,0.08)' }}
                className="w-12 h-12 rounded-2xl flex items-center justify-center mb-5 group-hover:bg-[#002290] transition">
                <Icon size={22} style={{ color: '#002290' }} className="group-hover:text-white transition" />
              </div>
              <h3 className="font-extrabold text-gray-900 mb-2">{title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
