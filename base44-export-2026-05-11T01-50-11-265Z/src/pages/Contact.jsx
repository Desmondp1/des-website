const db = globalThis.__B44_DB__ || { auth:{ isAuthenticated: async()=>false, me: async()=>null }, entities:new Proxy({}, { get:()=>({ filter:async()=>[], get:async()=>null, create:async()=>({}), update:async()=>({}), delete:async()=>({}) }) }), integrations:{ Core:{ UploadFile:async()=>({ file_url:'' }) } } };

import { useState } from 'react';

import { Phone, Mail, MapPin, Clock, Instagram, CheckCircle, MessageSquare } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import LightTrailDivider from '../components/LightTrailDivider';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await db.integrations.Core.SendEmail({
      to: 'desmondsmobiledetailing1@gmail.com',
      subject: `New Contact from ${form.name}`,
      body: `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\n\nMessage:\n${form.message}`,
    }).catch(() => {});
    setLoading(false);
    setSubmitted(true);
  };

  const contacts = [
    { icon: Phone, label: 'COMM_CHANNEL', value: '832-336-1826', sub: 'Text for fastest response', href: 'tel:8323361826' },
    { icon: Mail, label: 'EMAIL', value: 'desmondsmobiledetailing1@gmail.com', sub: 'Allow 24hr response', href: 'mailto:desmondsmobiledetailing1@gmail.com' },
    { icon: MapPin, label: 'SERVICE_RADIUS', value: 'Houston & Surrounding Areas', sub: 'We come to you', href: null },
    { icon: Clock, label: 'OPERATING_HOURS', value: 'Friday – Sunday', sub: '7:00 AM – 6:00 PM · Limited Slots', href: null },
  ];

  return (
    <div className="min-h-screen bg-obsidian font-inter">
      <Navbar />

      {/* Hero */}
      <section className="pt-36 pb-16 px-6 text-center relative overflow-hidden">
        <div className="absolute top-1/2 left-0 right-0 light-trail opacity-30" />
        <p className="text-cobalt text-xs font-semibold tracking-[0.4em] mb-4">GET IN TOUCH</p>
        <h1 className="font-bebas text-[clamp(3rem,7vw,7rem)] text-white tracking-wider">CONTACT US</h1>
        <p className="text-white/50 text-sm font-inter max-w-md mx-auto mt-4 leading-relaxed">
          Ready to book or have questions? We're here. Text is the fastest way to reach us.
        </p>
      </section>

      <LightTrailDivider />

      <section className="py-20 max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16">

          {/* Left: Contact Data */}
          <div>
            <p className="text-cobalt text-xs font-bold tracking-[0.3em] mb-10 uppercase">Contact Information</p>
            <div className="space-y-0">
              {contacts.map((c, i) => (
                <div key={i} className={`py-8 ${i < contacts.length - 1 ? 'border-b border-white/10' : ''}`}>
                  <div className="flex items-start gap-5">
                    <div className="w-12 h-12 border border-cobalt/30 flex items-center justify-center flex-shrink-0">
                      <c.icon className="w-5 h-5 text-cobalt" />
                    </div>
                    <div>
                      <p className="text-white/30 text-xs tracking-[0.3em] font-mono mb-2">{c.label}</p>
                      {c.href ? (
                        <a href={c.href} className="text-white font-semibold text-lg hover:text-cobalt transition-colors block leading-tight">
                          {c.value}
                        </a>
                      ) : (
                        <p className="text-white font-semibold text-lg leading-tight">{c.value}</p>
                      )}
                      <p className="text-white/40 text-xs mt-1 font-inter">{c.sub}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Social */}
            <div className="mt-10 pt-8 border-t border-white/10">
              <p className="text-white/30 text-xs tracking-[0.3em] font-mono mb-5">SOCIAL_MEDIA</p>
              <div className="flex items-center gap-4">
                <a
                  href="https://instagram.com/desmondsmobiledetailing1"
                  target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-3 px-5 py-3 border border-white/10 bg-gunmetal hover:border-cobalt hover:text-cobalt text-white/60 text-sm font-semibold tracking-wider transition-all"
                >
                  <Instagram className="w-4 h-4" />
                  @DESMONDSMOBILEDETAILING1
                </a>
              </div>
            </div>
          </div>

          {/* Right: Form or Book CTA */}
          <div>
            <p className="text-cobalt text-xs font-bold tracking-[0.3em] mb-10 uppercase">Send a Message</p>

            {submitted ? (
              <div className="border border-cobalt/20 bg-gunmetal p-10 text-center">
                <CheckCircle className="w-12 h-12 text-cobalt mx-auto mb-4" />
                <h3 className="font-bebas text-2xl text-white tracking-wider mb-2">MESSAGE SENT</h3>
                <p className="text-white/50 text-sm font-inter">We'll get back to you soon. For faster response, text 832-336-1826.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                {[
                  { field: 'name', label: 'Full Name', type: 'text' },
                  { field: 'email', label: 'Email', type: 'email' },
                  { field: 'phone', label: 'Phone Number', type: 'tel' },
                ].map(({ field, label, type }) => (
                  <div key={field}>
                    <label className="text-white/40 text-xs tracking-widest font-inter block mb-2 uppercase">{label}</label>
                    <input
                      type={type}
                      required
                      value={form[field]}
                      onChange={(e) => setForm(p => ({ ...p, [field]: e.target.value }))}
                      placeholder={label}
                      className="input-dark px-0 py-3 text-sm"
                    />
                  </div>
                ))}
                <div>
                  <label className="text-white/40 text-xs tracking-widest font-inter block mb-2 uppercase">Message</label>
                  <textarea
                    required
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm(p => ({ ...p, message: e.target.value }))}
                    placeholder="How can we help you?"
                    className="input-dark px-0 py-3 text-sm resize-none w-full"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="btn-cobalt w-full py-4 font-inter font-bold text-sm tracking-[0.2em] uppercase flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-4 h-4" />
                  {loading ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            )}

            {/* Quick Book */}
            <div className="mt-8 border border-cobalt/10 bg-gunmetal p-6">
              <p className="text-white/40 text-xs tracking-wider font-inter mb-3">READY TO BOOK?</p>
              <Link to="/booking" className="btn-cobalt w-full py-4 font-inter font-bold text-sm tracking-[0.2em] uppercase flex items-center justify-center gap-2">
                Book Online Now
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Map / Service Area */}
      <section className="py-16 px-6 max-w-6xl mx-auto">
        <div className="border border-cobalt/20 bg-gunmetal overflow-hidden">
          <div className="relative">
            <iframe
              title="Houston Service Area"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d443755.5884938476!2d-95.77516!3d29.760427!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8640b8b4488d8501%3A0xca0d02def365053b!2sHouston%2C%20TX!5e0!3m2!1sen!2sus!4v1620000000000!5m2!1sen!2sus"
              width="100%"
              height="300"
              style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) saturate(0.3) brightness(0.7)' }}
              allowFullScreen=""
              loading="lazy"
            />
            <div className="absolute inset-0 pointer-events-none border border-cobalt/20" />
          </div>
          <div className="p-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <p className="text-white font-semibold text-lg">Houston & Surrounding Areas</p>
              <p className="text-white/40 text-sm font-inter mt-1">We travel to you — mobile service at your convenience</p>
            </div>
            <a href="tel:8323361826" className="btn-cobalt px-8 py-4 font-inter font-bold text-sm tracking-[0.2em] uppercase whitespace-nowrap">
              Call Now
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}