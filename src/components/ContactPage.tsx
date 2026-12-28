import { CheckCircle2, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { useState } from 'react';
import { SiteFooter } from './SiteFooter';

const SALONS = [
  {
    city: 'Paris',
    address: '14 Place Vendôme, 75001 Paris',
    hours: 'Tue – Sat · 10:00 – 18:30',
  },
  {
    city: 'Geneva',
    address: '42 Rue du Rhône, 1204 Genève',
    hours: 'Mon – Sat · 10:00 – 18:00',
  },
  {
    city: 'New York',
    address: '718 Madison Avenue, NY 10065',
    hours: 'Tue – Sat · 10:30 – 18:30',
  },
];

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [salon, setSalon] = useState('Paris');
  const [subject, setSubject] = useState('Private Viewing');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="page-enter min-h-screen bg-[#e9edf5] text-[#070d1c]">
      {/* Dark intro header */}
      <section className="border-b border-white/10 bg-[#020610] text-white">
        <div className="mx-auto max-w-[1440px] px-5 py-12 md:px-11 md:py-16">
          <p className="text-[12px] tracking-[0.34em] text-[#b89b5e] uppercase">
            Concierge &amp; Salons
          </p>
          <h1 className="mt-3 text-[40px] font-black leading-[1.04] tracking-[-0.02em] text-white md:text-[60px]">
            Contact Sapheira
          </h1>
          <p className="mt-4 max-w-[540px] text-[16px] leading-[1.68] text-white/70">
            Arrange a private viewing, inquire about bespoke sapphire sourcing,
            or reach our client care specialists for sizing and lifetime
            maintenance.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <main className="mx-auto max-w-[1440px] px-5 py-14 md:px-11 md:py-22">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left: Concierge & Salons */}
          <div className="lg:col-span-5">
            <h2 className="text-[30px] font-bold text-[#070d1c]">
              Private Viewing Rooms
            </h2>
            <div className="mt-6 divide-y divide-[#070d1c]/14 border-y border-[#070d1c]/14">
              {SALONS.map((s) => (
                <div key={s.city} className="py-5">
                  <div className="text-[20px] font-bold text-[#070d1c]">
                    {s.city}
                  </div>
                  <div className="mt-1.5 flex items-center gap-2 text-[14.5px] text-[#4d5568]">
                    <MapPin className="h-4 w-4 shrink-0 text-[#1e3a8a]" strokeWidth={1.6} />
                    <span>{s.address}</span>
                  </div>
                  <div className="mt-1 flex items-center gap-2 text-[14px] text-[#4d5568]">
                    <Clock className="h-4 w-4 shrink-0 text-[#1e3a8a]" strokeWidth={1.6} />
                    <span>{s.hours}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 space-y-3 text-[15px] text-[#4d5568]">
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-[#1e3a8a]" strokeWidth={1.7} />
                <span>concierge@sapheira.com</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-[#1e3a8a]" strokeWidth={1.7} />
                <span className="tabular-nums">+1 (212) 555-0194</span>
              </div>
            </div>
          </div>

          {/* Right: Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-[24px] border border-[#070d1c]/12 bg-white/80 p-7 backdrop-blur-sm md:p-10">
              {submitted ? (
                <div className="py-12 text-center">
                  <CheckCircle2
                    className="mx-auto h-11 w-11 text-[#1e3a8a]"
                    strokeWidth={1.5}
                  />
                  <h3 className="mt-5 text-[28px] font-bold text-[#070d1c]">
                    Inquiry Received
                  </h3>
                  <p className="mx-auto mt-3 max-w-[420px] text-[15.5px] leading-[1.65] text-[#4d5568]">
                    Thank you, {name}. Our {salon} salon specialist will respond
                    to <span className="text-[#070d1c]">{email}</span> within
                    one business day.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setName('');
                      setEmail('');
                      setMessage('');
                      setSubmitted(false);
                    }}
                    className="mt-7 cursor-pointer rounded-full border border-[#070d1c]/75 bg-transparent px-7 py-2.5 text-[14.5px] text-[#070d1c] transition-colors hover:bg-[#070d1c] hover:text-white"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <h2 className="text-[28px] font-bold text-[#070d1c]">
                      Send an Inquiry
                    </h2>
                    <p className="mt-1.5 text-[14.5px] text-[#4d5568]">
                      All inquiries receive a personal response from a Sapheira
                      gemologist.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="text-[12px] tracking-[0.12em] text-[#4d5568] uppercase">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Full name"
                        className="mt-1.5 h-12 w-full rounded-xl border border-[#070d1c]/20 bg-white px-4 text-[15px] text-[#070d1c] placeholder:text-[#4d5568]/45 focus:border-[#1e3a8a] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-[12px] tracking-[0.12em] text-[#4d5568] uppercase">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="mt-1.5 h-12 w-full rounded-xl border border-[#070d1c]/20 bg-white px-4 text-[15px] text-[#070d1c] placeholder:text-[#4d5568]/45 focus:border-[#1e3a8a] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="text-[12px] tracking-[0.12em] text-[#4d5568] uppercase">
                        Preferred Salon
                      </label>
                      <select
                        value={salon}
                        onChange={(e) => setSalon(e.target.value)}
                        className="mt-1.5 h-12 w-full rounded-xl border border-[#070d1c]/20 bg-white px-4 text-[15px] text-[#070d1c] focus:border-[#1e3a8a] focus:outline-none"
                      >
                        <option value="Paris">Paris — Place Vendôme</option>
                        <option value="Geneva">Geneva — Rue du Rhône</option>
                        <option value="New York">New York — Madison Ave</option>
                        <option value="Virtual">Virtual Consultation</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-[12px] tracking-[0.12em] text-[#4d5568] uppercase">
                        Subject
                      </label>
                      <select
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        className="mt-1.5 h-12 w-full rounded-xl border border-[#070d1c]/20 bg-white px-4 text-[15px] text-[#070d1c] focus:border-[#1e3a8a] focus:outline-none"
                      >
                        <option value="Private Viewing">Private Viewing</option>
                        <option value="Bespoke Commission">
                          Bespoke Commission
                        </option>
                        <option value="Sizing & Care">Sizing &amp; Care</option>
                        <option value="Order Assistance">
                          Order Assistance
                        </option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="text-[12px] tracking-[0.12em] text-[#4d5568] uppercase">
                      Message *
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us about the piece, preferred viewing date, or question..."
                      className="mt-1.5 w-full resize-none rounded-xl border border-[#070d1c]/20 bg-white p-4 text-[15px] text-[#070d1c] placeholder:text-[#4d5568]/45 focus:border-[#1e3a8a] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="h-12 cursor-pointer rounded-full border-none bg-[#b89b5e] px-9 text-[16px] font-medium text-white transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:brightness-110 active:scale-[0.98]"
                  >
                    Send Inquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </main>

      <SiteFooter tone="light" />
    </div>
  );
}
