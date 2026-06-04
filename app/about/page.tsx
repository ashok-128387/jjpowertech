import { CheckCircle2, Target, Eye, Zap, ShieldCheck, Users, Clock, Star } from 'lucide-react';

export default function About() {
  return (
    <div style={{ backgroundColor: '#F0F4FF' }} className="min-h-screen">
      {/* Page Header */}
      <div style={{ background: 'linear-gradient(135deg, #002290, #001a6e)' }} className="py-16 text-white text-center">
        <p className="text-blue-200 text-sm font-semibold uppercase tracking-widest mb-2">Who We Are</p>
        <h1 className="text-4xl md:text-5xl font-extrabold">About JJ Power Tech</h1>
        <p className="text-blue-100 mt-3 max-w-xl mx-auto">25+ years of excellence in turbine & generator services across India</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">

        {/* Founder Story */}
        <div className="mb-20">
          {/* Section Header */}
          <div className="text-center mb-16">
            <span style={{ color: '#002290' }} className="font-semibold text-sm uppercase tracking-widest">Our Origin</span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mt-3 leading-tight">
              From Gatekeeper Rejections to{' '}<br className="hidden md:block" />
              <span style={{ color: '#002290' }}>Industry Leaders</span>
            </h2>
            <p className="text-gray-500 mt-4 max-w-xl mx-auto text-lg italic">The JJ Power Tech Story</p>
            <div className="mt-6 flex justify-center">
              <div style={{ backgroundColor: '#002290' }} className="h-1 w-20 rounded-full" />
            </div>
          </div>

          {/* Part 1 — Sribharath Naik */}
          <div className="grid md:grid-cols-2 gap-14 items-center mb-20">
            {/* Image */}
            <div className="relative group">
              <div className="absolute -inset-3 rounded-3xl opacity-20 blur-xl" style={{ background: 'linear-gradient(135deg, #002290, #ff6a00)' }} />
              <div className="relative rounded-3xl overflow-hidden shadow-2xl" style={{ border: '4px solid white' }}>
                <img
                  src="/WhatsApp Image 2026-06-03 at 12.00.18 PM.jpeg"
                  alt="Mr. Sribharath Naik"
                  className="w-full h-[460px] object-cover object-top group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="flex items-end justify-between">
                    <div>
                      <p className="text-white font-extrabold text-xl">Mr. Sribharath Naik</p>
                      <p className="text-red-300 text-sm font-medium">Co-Founder &amp; CEO</p>
                    </div>
                    <div style={{ backgroundColor: '#002290' }} className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg">1</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Text */}
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold mb-6" style={{ backgroundColor: 'rgba(0,34,144,0.08)', color: '#002290', border: '1.5px solid rgba(0,34,144,0.25)' }}>
                ✦ The Beginning
              </div>
              <p className="text-gray-700 leading-relaxed mb-4 text-[15px]">
                Every great engineering marvel starts with a spark. For JJ Power Tech, the journey of our founder, <strong className="text-gray-900">Mr. Sribharath Naik</strong>, did not start in a boardroom after completing his technical education. It started at the security gates of countless companies.
              </p>
              <p className="text-gray-700 leading-relaxed mb-5 text-[15px]">
                Day after day, he walked from gate to gate, handing his resume to security guards, only to hear the same repetitive phrase:
              </p>

              {/* Quote callout */}
              <div className="relative mb-6 pl-5" style={{ borderLeft: '4px solid #002290' }}>
                <p className="text-gray-900 font-bold text-xl italic">&quot;We will inform you.&quot;</p>
              </div>

              <p className="text-gray-700 leading-relaxed mb-4 text-[15px]">
                When he finally entered the workforce as an assistant engineer, he spent years searching for his true calling — gaining diverse experience across{' '}
                <strong className="text-gray-900">17 different companies</strong> in Manufacturing, Robotics, Aerospace, Banking and more. But the rigid corporate structure never felt right, and a meager salary of{' '}
                <strong className="text-gray-900">₹9,000</strong> could not contain his ambition.
              </p>
              <p className="text-gray-700 leading-relaxed text-[15px]">
                He realized he was not built to follow a standard path — he was built to <strong className="text-gray-900">lead</strong>. Starting from scratch required immense financial courage and grueling travel across every single state in India to master the market. Driven by this vision, he decided to enter the <strong className="text-gray-900">Power Generation sector</strong>.
              </p>
            </div>
          </div>

          {/* Divider */}
          <div className="flex items-center gap-4 mb-20">
            <div className="flex-1 h-px bg-blue-100" />
            <div style={{ backgroundColor: '#002290' }} className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold shadow">★</div>
            <div className="flex-1 h-px bg-blue-100" />
          </div>

          {/* Part 2 — Guleshwar */}
          <div className="grid md:grid-cols-2 gap-14 items-center">
            {/* Text */}
            <div className="order-2 md:order-1">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold mb-6" style={{ backgroundColor: 'rgba(0,34,144,0.08)', color: '#002290', border: '1.5px solid rgba(0,34,144,0.25)' }}>
                ✦ The Partnership
              </div>
              <p className="text-gray-700 leading-relaxed mb-4 text-[15px]">
                To turn this massive vision into reality, he joined forces with his trusted business partner,{' '}
                <strong className="text-gray-900">Mr. Guleshwar</strong> — who was working as an instrumentation engineer in a steel manufacturing plant.
              </p>

              {/* Quote callout */}
              <div className="relative mb-6 pl-5" style={{ borderLeft: '4px solid #002290' }}>
                <p className="text-gray-900 font-bold text-lg italic">When Sribharath shared his business vision, Guleshwar did not hesitate — resigning the very next day with total conviction.</p>
              </div>

              <p className="text-gray-700 leading-relaxed mb-8 text-[15px]">
                United by shared determination and absolute faith in <strong className="text-gray-900">Jai Jagannath</strong>, they officially established <strong className="text-gray-900">JJ Power Tech</strong> in the holy land of <strong className="text-gray-900">Puri, Odisha</strong>.
              </p>

              {/* Achievement Card */}
              <div style={{ background: 'linear-gradient(135deg, #002290 0%, #001a6e 100%)', boxShadow: '0 15px 40px rgba(0,34,144,0.3)' }} className="rounded-2xl p-7 text-white">
                <p className="font-extrabold text-xl mb-1">🏆 Today&apos;s Achievement</p>
                <div className="h-px bg-white/20 my-3" />
                <p className="text-blue-100 text-sm leading-relaxed">
                  Through the joint leadership of Mr. Sribharath Naik and Mr. Guleshwar, JJ Power Tech has transformed into an engineering powerhouse with an annual turnover exceeding{' '}
                  <strong className="text-white text-base">₹4–5 Crores</strong>.
                </p>
                <p className="text-blue-100 text-sm leading-relaxed mt-3">
                  Specializing in major &amp; minor overhauling of steam turbines and generators, alongside the reliable supply of high-grade engineering spare parts — we don&apos;t just fix machinery, we bring the same unstoppable energy that built this company from the ground up.
                </p>
              </div>
            </div>

            {/* Image */}
            <div className="order-1 md:order-2 relative group">
              <div className="absolute -inset-3 rounded-3xl opacity-20 blur-xl" style={{ background: 'linear-gradient(135deg, #002290, #ff6a00)' }} />
              <div className="relative rounded-3xl overflow-hidden shadow-2xl" style={{ border: '4px solid white' }}>
                <img
                  src="/WhatsApp Image 2026-06-03 at 12.17.41 PM.jpeg"
                  alt="Mr. Guleshwar"
                  className="w-full h-[460px] object-cover object-top group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="flex items-end justify-between">
                    <div>
                      <p className="text-white font-extrabold text-xl">Mr. Guleshwar</p>
                      <p className="text-red-300 text-sm font-medium">Co-Founder</p>
                    </div>
                    <div style={{ backgroundColor: '#002290' }} className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg">2</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Intro */}
        <div className="grid md:grid-cols-2 gap-14 items-center mb-20">
          <div>
            <span style={{ color: '#002290' }} className="font-semibold text-sm uppercase tracking-widest">Our Story</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-2 mb-5">Powering India's Industries Since 2000</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              JJ Power Tech is a leading service provider specializing in the overhauling, maintenance, and repair of steam turbines and generators for power plants across India. Based in Raipur, Chhattisgarh, we serve major industries including steel, cement, paper, sugar, and captive power plants.
            </p>
            <p className="text-gray-600 leading-relaxed mb-6">
              With over 25 years of hands-on experience, our team of expert engineers and technicians delivers world-class services backed by genuine OEM spare parts and cutting-edge diagnostic tools. We are committed to zero-downtime solutions and 24/7 emergency response.
            </p>
            <div className="space-y-3">
              {['GSTIN: 22AAVFJ4919L1ZT', 'ISO Certified Processes', 'Pan-India Service Coverage', '24/7 Emergency Response Team', 'Genuine OEM Parts Only'].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle2 size={18} style={{ color: '#002290' }} className="shrink-0" />
                  <span className="text-gray-700 text-sm font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div style={{ backgroundColor: '#FFF0E8', borderColor: '#002290' }} className="rounded-3xl border-2 overflow-hidden shadow-xl">
              <img src="/profile.png" alt="JJ Power Tech Profile" className="w-full object-cover" />
            </div>
            <div style={{ backgroundColor: '#002290' }} className="absolute -bottom-5 -right-5 w-24 h-24 rounded-2xl flex flex-col items-center justify-center text-white shadow-lg">
              <span className="text-2xl font-extrabold">25+</span>
              <span className="text-xs text-center leading-tight">Years of Excellence</span>
            </div>
          </div>
        </div>

        {/* Vision Mission Strength */}
        <div className="grid md:grid-cols-3 gap-6 mb-20">
          {[
            { icon: Eye, title: 'Our Vision', text: '24/7 support for emergency and regular maintenance of power plant turbine-generator systems. We identify root causes for failures and ensure smooth power generation operation.' },
            { icon: Target, title: 'Our Mission', text: 'Providing the best quality products and services from leading manufacturers. Servicing and maintaining all equipment with experienced technicians dedicated to your success.' },
            { icon: Zap, title: 'Our Strength', text: 'Deep technical expertise, genuine OEM parts, rapid deployment across India, and a commitment to zero-downtime solutions for our clients in every industry.' },
          ].map(({ icon: Icon, title, text }, i) => (
            <div key={i} className="bg-white rounded-2xl p-8 border border-blue-100 shadow-sm hover:shadow-md transition">
              <div style={{ backgroundColor: 'rgba(0,34,144,0.1)' }} className="w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                <Icon size={24} style={{ color: '#002290' }} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{text}</p>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div style={{ background: 'linear-gradient(135deg, #002290, #001a6e)' }} className="rounded-3xl p-10 text-white mb-20">
          <h2 className="text-2xl font-extrabold text-center mb-10">JJ Power Tech by Numbers</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { icon: Star, value: '25+', label: 'Years Experience' },
              { icon: CheckCircle2, value: '500+', label: 'Projects Completed' },
              { icon: Users, value: '100+', label: 'Happy Clients' },
              { icon: Clock, value: '24/7', label: 'Emergency Support' },
            ].map(({ icon: Icon, value, label }, i) => (
              <div key={i}>
                <Icon size={28} className="mx-auto mb-2 opacity-80" />
                <p className="text-4xl font-extrabold">{value}</p>
                <p className="text-blue-100 text-sm mt-1">{label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Why Choose Us */}
        <div className="mb-10">
          <div className="text-center mb-10">
            <span style={{ color: '#002290' }} className="font-semibold text-sm uppercase tracking-widest">Why Choose Us</span>
            <h2 className="text-3xl font-extrabold text-gray-900 mt-2">The JJ Advantage</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { icon: Clock, title: '24/7 Emergency', desc: 'Round-the-clock emergency response for critical power plant breakdowns anywhere in India.' },
              { icon: ShieldCheck, title: 'OEM Quality', desc: 'Only genuine OEM parts used — no compromises on quality, safety, or performance.' },
              { icon: Users, title: 'Expert Team', desc: 'Highly trained engineers with 25+ years of hands-on turbine and generator experience.' },
              { icon: Star, title: 'Pan-India Reach', desc: 'Rapid deployment to any location across India within hours of your call.' },
            ].map(({ icon: Icon, title, desc }, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 border border-blue-100 shadow-sm hover:shadow-md transition text-center">
                <div style={{ backgroundColor: 'rgba(0,34,144,0.1)' }} className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Icon size={24} style={{ color: '#002290' }} />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{title}</h3>
                <p className="text-gray-500 text-sm">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
