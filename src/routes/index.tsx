import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: Home,
})

function Home() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/helios-logo.png" alt="Helios Energy ENT Logo" className="h-12 w-auto" />
            <div>
              <div className="font-bold text-xl text-yellow-600 leading-tight">Helios Energy ENT</div>
              <div className="text-xs text-gray-500 uppercase tracking-wider">Electrical Engineering</div>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-700">
            <a href="#services" className="hover:text-yellow-600 transition-colors">Services</a>
            <a href="#about" className="hover:text-yellow-600 transition-colors">About</a>
            <a href="#contact" className="hover:text-yellow-600 transition-colors">Contact</a>
            <a href="tel:0594023337" className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg transition-colors">Call Us</a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="relative pt-24 pb-20 bg-gradient-to-br from-gray-900 via-gray-800 to-yellow-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-96 h-96 bg-yellow-400 rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-80 h-80 bg-yellow-300 rounded-full blur-3xl"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-6 py-20 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 text-center md:text-left">
            <div className="inline-block bg-yellow-500/20 border border-yellow-500/40 text-yellow-300 text-sm font-semibold px-4 py-1.5 rounded-full mb-6 uppercase tracking-wider">
              Trusted Electrical Engineering
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6">
              Powering Your <span className="text-yellow-400">Future</span> with Precision
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-xl">
              Helios Energy ENT delivers expert electrical engineering solutions — from residential installations to large-scale industrial projects. Safe, reliable, and efficient.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <a href="#contact" className="bg-yellow-500 hover:bg-yellow-400 text-gray-900 font-bold px-8 py-4 rounded-xl transition-all shadow-lg hover:shadow-yellow-500/30 text-center">
                Get a Free Quote
              </a>
              <a href="#services" className="border border-white/30 hover:bg-white/10 text-white font-semibold px-8 py-4 rounded-xl transition-all text-center">
                Our Services
              </a>
            </div>
          </div>
          <div className="flex-shrink-0">
            <div className="w-64 h-64 md:w-80 md:h-80 bg-white/10 rounded-3xl border border-white/20 flex items-center justify-center p-8 backdrop-blur">
              <img src="/helios-logo.png" alt="Helios Energy ENT" className="w-full h-full object-contain drop-shadow-2xl" />
            </div>
          </div>
        </div>
        {/* Stats bar */}
        <div className="relative max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 bg-white/5 border border-white/10 rounded-2xl p-8">
            {[
              { value: '10+', label: 'Years Experience' },
              { value: '500+', label: 'Projects Completed' },
              { value: '100%', label: 'Safety Record' },
              { value: '24/7', label: 'Emergency Support' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl font-extrabold text-yellow-400">{stat.value}</div>
                <div className="text-sm text-gray-400 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="text-yellow-600 font-semibold uppercase tracking-wider text-sm mb-3">What We Do</div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">Our Electrical Services</h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              From design to installation and maintenance, we cover every aspect of electrical engineering with skill and care.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: '⚡',
                title: 'Residential Wiring',
                desc: 'Safe and code-compliant electrical installations for homes — new builds, renovations, and upgrades.',
              },
              {
                icon: '🏭',
                title: 'Industrial & Commercial',
                desc: 'Heavy-duty electrical systems for factories, warehouses, offices, and commercial complexes.',
              },
              {
                icon: '🔌',
                title: 'Panel Upgrades',
                desc: 'Upgrade your electrical panel to handle modern loads safely and efficiently.',
              },
              {
                icon: '💡',
                title: 'Lighting Solutions',
                desc: 'Energy-efficient LED retrofits, smart lighting systems, and outdoor/security lighting.',
              },
              {
                icon: '☀️',
                title: 'Solar & Renewable',
                desc: 'Solar panel integration, inverter installation, and grid-tied or off-grid power systems.',
              },
              {
                icon: '🛡️',
                title: 'Maintenance & Inspection',
                desc: 'Routine maintenance, fault-finding, safety inspections, and emergency repair services.',
              },
            ].map((service) => (
              <div
                key={service.title}
                className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-md hover:border-yellow-200 transition-all group"
              >
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-yellow-600 transition-colors">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <div className="bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-3xl p-1 shadow-2xl shadow-yellow-200">
                <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-12 flex items-center justify-center min-h-72">
                  <img src="/helios-logo.png" alt="Helios Energy ENT" className="w-48 h-48 object-contain drop-shadow-xl" />
                </div>
              </div>
            </div>
            <div>
              <div className="text-yellow-600 font-semibold uppercase tracking-wider text-sm mb-3">Who We Are</div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6">About Helios Energy ENT</h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                Helios Energy ENT is a professional electrical engineering company dedicated to delivering safe, reliable, and innovative electrical solutions. Our team of qualified engineers and technicians brings decades of combined experience to every project.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                We serve residential, commercial, and industrial clients with equal commitment to quality. Every installation is done to the highest safety standards, ensuring peace of mind for our customers long after the job is complete.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: 'Licensed & Insured', icon: '✅' },
                  { label: 'Certified Engineers', icon: '🎓' },
                  { label: 'Quality Materials', icon: '🔧' },
                  { label: 'On-Time Delivery', icon: '⏱️' },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-3 bg-yellow-50 rounded-xl px-4 py-3">
                    <span className="text-xl">{item.icon}</span>
                    <span className="font-semibold text-gray-800 text-sm">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 bg-gradient-to-r from-yellow-500 to-yellow-400">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">Ready to Start Your Project?</h2>
          <p className="text-gray-800 text-lg mb-8">Contact us today for a free consultation and quote. We're here to help.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:0594023337" className="bg-gray-900 hover:bg-gray-800 text-white font-bold px-8 py-4 rounded-xl transition-all shadow-lg text-center">
              📞 Call 0594023337
            </a>
            <a href="mailto:heliosenergyent@gmail.com" className="bg-white hover:bg-gray-100 text-gray-900 font-bold px-8 py-4 rounded-xl transition-all shadow-lg text-center">
              ✉️ Email Us
            </a>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="text-yellow-600 font-semibold uppercase tracking-wider text-sm mb-3">Reach Out</div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">Contact Us</h2>
            <p className="text-gray-600 max-w-xl mx-auto text-lg">
              Have a project in mind or need emergency electrical support? Get in touch — we're ready to help.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {/* Contact Details */}
            <div className="space-y-6">
              {[
                {
                  icon: '📞',
                  label: 'Phone',
                  value: '0594023337',
                  href: 'tel:0594023337',
                  display: '0594 023 337',
                },
                {
                  icon: '✉️',
                  label: 'Email',
                  value: 'heliosenergyent@gmail.com',
                  href: 'mailto:heliosenergyent@gmail.com',
                  display: 'heliosenergyent@gmail.com',
                },
                {
                  icon: '📘',
                  label: 'Facebook',
                  value: 'heliosenergyent',
                  href: 'https://www.facebook.com/heliosenergyent',
                  display: 'facebook.com/heliosenergyent',
                },
                {
                  icon: '🎵',
                  label: 'TikTok',
                  value: 'heliosenergyent',
                  href: 'https://www.tiktok.com/@heliosenergyent',
                  display: '@heliosenergyent',
                },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="flex items-center gap-5 bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md hover:border-yellow-200 transition-all group"
                >
                  <div className="w-14 h-14 bg-yellow-50 group-hover:bg-yellow-100 rounded-xl flex items-center justify-center text-2xl flex-shrink-0 transition-colors">
                    {item.icon}
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">{item.label}</div>
                    <div className="font-semibold text-gray-900 group-hover:text-yellow-600 transition-colors">{item.display}</div>
                  </div>
                </a>
              ))}
            </div>

            {/* Message Form */}
            <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Send a Message</h3>
              <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); alert('Thank you! We will get back to you shortly.') }}>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Your Name</label>
                  <input
                    type="text"
                    required
                    placeholder="John Doe"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-yellow-400 focus:ring-2 focus:ring-yellow-100 outline-none transition-all text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Phone / Email</label>
                  <input
                    type="text"
                    required
                    placeholder="Your contact details"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-yellow-400 focus:ring-2 focus:ring-yellow-100 outline-none transition-all text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Message</label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Describe your project or inquiry..."
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-yellow-400 focus:ring-2 focus:ring-yellow-100 outline-none transition-all text-sm resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-yellow-500 hover:bg-yellow-400 text-gray-900 font-bold py-3.5 rounded-xl transition-all shadow-md hover:shadow-yellow-300/50"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-8">
            <div className="flex items-center gap-3">
              <img src="/helios-logo.png" alt="Helios Energy ENT" className="h-10 w-auto opacity-90" />
              <div>
                <div className="text-white font-bold">Helios Energy ENT</div>
                <div className="text-xs text-gray-500">Electrical Engineering</div>
              </div>
            </div>
            <div className="flex flex-wrap gap-6 text-sm justify-center">
              <a href="tel:0594023337" className="hover:text-yellow-400 transition-colors">📞 0594023337</a>
              <a href="mailto:heliosenergyent@gmail.com" className="hover:text-yellow-400 transition-colors">✉️ heliosenergyent@gmail.com</a>
              <a href="https://www.facebook.com/heliosenergyent" target="_blank" rel="noopener noreferrer" className="hover:text-yellow-400 transition-colors">📘 Facebook</a>
              <a href="https://www.tiktok.com/@heliosenergyent" target="_blank" rel="noopener noreferrer" className="hover:text-yellow-400 transition-colors">🎵 TikTok</a>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-6 text-center text-sm">
            © {new Date().getFullYear()} Helios Energy ENT. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  )
}
