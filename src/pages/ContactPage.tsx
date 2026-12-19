import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Instagram, CheckCircle2 } from 'lucide-react';

interface ContactErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<ContactErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof ContactErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: ContactErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Please enter your name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      next.subject = 'Please add a short subject.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please enter at least 10 characters in your message.';
    }
    if (Object.keys(next).length > 0) {
      setErrors(next);
      return;
    }
    setSubmitted(true);
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="bg-[#F8F5F0] min-h-[78vh] py-14 lg:py-20">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-xl pb-10 border-b border-[#E4DDD2]">
          <p className="text-[11px] tracking-[0.2em] uppercase text-[#8F6F3E] mb-2">
            Client Concierge
          </p>
          <h1 className="font-serif-display text-4xl sm:text-5xl text-[#171717]">
            Connect With ÉLORA
          </h1>
          <p className="mt-3 text-sm sm:text-[15px] text-[#554E46] leading-relaxed">
            Inquire about sizing guidance, bridal saree appointments, or styling assistance from
            our Mumbai flagship atelier.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Contact Form */}
          <div className="lg:col-span-7 bg-white border border-[#E4DDD2] p-7 sm:p-10">
            {submitted ? (
              <div className="py-10 text-center space-y-4">
                <CheckCircle2 className="w-10 h-10 text-[#B08D57] mx-auto" strokeWidth={1.4} />
                <h2 className="font-serif-display text-3xl text-[#171717]">
                  Inquiry Received (Demo)
                </h2>
                <p className="text-sm text-[#554E46] max-w-md mx-auto leading-relaxed">
                  Thank you for reaching out. Because this storefront is a frontend demonstration,
                  no actual email has been sent.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-2 h-10 px-6 border border-[#171717] text-xs tracking-[0.12em] uppercase text-[#171717] hover:bg-[#171717] hover:text-[#F8F5F0] transition-colors"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <h2 className="font-serif-display text-2xl text-[#171717] pb-3 border-b border-[#EAE3D8]">
                  Write to Our Atelier
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="c-name" className="block text-xs text-[#554E46] mb-1.5">
                      Your Name *
                    </label>
                    <input
                      id="c-name"
                      name="name"
                      type="text"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Full name"
                      className={`w-full h-11 px-3.5 bg-[#F8F5F0] border text-sm text-[#171717] focus:outline-none focus:border-[#171717] ${
                        errors.name ? 'border-[#C48282]' : 'border-[#D8C8B5]'
                      }`}
                    />
                    {errors.name && <p className="mt-1 text-xs text-[#9C2F2F]">{errors.name}</p>}
                  </div>

                  <div>
                    <label htmlFor="c-email" className="block text-xs text-[#554E46] mb-1.5">
                      Email Address *
                    </label>
                    <input
                      id="c-email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className={`w-full h-11 px-3.5 bg-[#F8F5F0] border text-sm text-[#171717] focus:outline-none focus:border-[#171717] ${
                        errors.email ? 'border-[#C48282]' : 'border-[#D8C8B5]'
                      }`}
                    />
                    {errors.email && <p className="mt-1 text-xs text-[#9C2F2F]">{errors.email}</p>}
                  </div>
                </div>

                <div>
                  <label htmlFor="c-subject" className="block text-xs text-[#554E46] mb-1.5">
                    Subject *
                  </label>
                  <input
                    id="c-subject"
                    name="subject"
                    type="text"
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="Styling consultation, sizing query, or bridal edit"
                    className={`w-full h-11 px-3.5 bg-[#F8F5F0] border text-sm text-[#171717] focus:outline-none focus:border-[#171717] ${
                      errors.subject ? 'border-[#C48282]' : 'border-[#D8C8B5]'
                    }`}
                  />
                  {errors.subject && (
                    <p className="mt-1 text-xs text-[#9C2F2F]">{errors.subject}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="c-message" className="block text-xs text-[#554E46] mb-1.5">
                    Message *
                  </label>
                  <textarea
                    id="c-message"
                    name="message"
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Share how our stylists can assist you..."
                    className={`w-full px-3.5 py-3 bg-[#F8F5F0] border text-sm text-[#171717] focus:outline-none focus:border-[#171717] ${
                      errors.message ? 'border-[#C48282]' : 'border-[#D8C8B5]'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-[#9C2F2F]">{errors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="h-12 px-9 bg-[#171717] hover:bg-[#2A2826] text-[#F8F5F0] text-xs tracking-[0.14em] uppercase font-medium transition-colors"
                >
                  Submit Inquiry (Demo)
                </button>
              </form>
            )}
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-[#B08D57] shrink-0 mt-0.5" strokeWidth={1.5} />
                <div>
                  <h3 className="font-sans text-xs tracking-[0.12em] uppercase text-[#171717] font-medium">
                    Flagship Atelier
                  </h3>
                  <p className="mt-1.5 text-sm text-[#554E46] leading-relaxed">
                    14 Kala Ghoda, Rope Walk Lane<br />
                    Fort, Mumbai, Maharashtra 400001
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone className="w-5 h-5 text-[#B08D57] shrink-0 mt-0.5" strokeWidth={1.5} />
                <div>
                  <h3 className="font-sans text-xs tracking-[0.12em] uppercase text-[#171717] font-medium">
                    Telephone
                  </h3>
                  <p className="mt-1.5 text-sm text-[#554E46] tabular-nums">+91 22 4090 1824</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Mail className="w-5 h-5 text-[#B08D57] shrink-0 mt-0.5" strokeWidth={1.5} />
                <div>
                  <h3 className="font-sans text-xs tracking-[0.12em] uppercase text-[#171717] font-medium">
                    Atelier Email
                  </h3>
                  <p className="mt-1.5 text-sm text-[#554E46]">concierge@eloraatelier.example</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Clock className="w-5 h-5 text-[#B08D57] shrink-0 mt-0.5" strokeWidth={1.5} />
                <div>
                  <h3 className="font-sans text-xs tracking-[0.12em] uppercase text-[#171717] font-medium">
                    Boutique Hours
                  </h3>
                  <p className="mt-1.5 text-sm text-[#554E46]">
                    Monday – Saturday: 10:30 AM – 7:30 PM IST<br />
                    Sunday: By Private Appointment
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-8 border-t border-[#E4DDD2]">
              <h3 className="font-sans text-xs tracking-[0.12em] uppercase text-[#171717] font-medium mb-4">
                Social Journal
              </h3>
              <div className="flex items-center gap-3">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="h-10 px-4 border border-[#D8C8B5] hover:border-[#171717] text-xs text-[#171717] inline-flex items-center gap-2 transition-colors"
                >
                  <Instagram className="w-4 h-4" strokeWidth={1.5} />
                  @elora.atelier
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
