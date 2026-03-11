"use client";

import { useState } from "react";
import { MapPin, Phone, Mail, Clock, MessageCircle, Send, ArrowRight, CheckCircle } from "lucide-react";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  country: "",
  course: "",
  intake: "",
  message: "",
};

export default function ContactPage() {
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  }

  return (
    <>
      {/* Hero */}
      <section className="hero-gradient pt-32 pb-20 relative">
        <div className="max-w-7xl mx-auto px-4 text-center text-white">
          <MessageCircle className="w-16 h-16 text-amber-400 mx-auto mb-4" />
          <h1 className="text-4xl md:text-5xl font-bold mb-5">
            Get in <span className="text-amber-400">Touch</span>
          </h1>
          <p className="text-blue-100 text-lg max-w-3xl mx-auto leading-relaxed">
            Ready to start your study abroad journey? Fill out the form below and our expert counselors
            will contact you within 24 hours for a free consultation.
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 40L1440 40L1440 20C1200 40 960 0 720 15C480 30 240 5 0 20L0 40Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* Contact Info + Form */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-10">

            {/* Contact Details */}
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-slate-800 mb-6">Contact Information</h2>

              {[
                {
                  icon: MapPin,
                  title: "Office Address",
                  lines: ["42, Global Tower, 5th Floor,", "MG Road, Bangalore - 560001,", "Karnataka, India"],
                  color: "bg-blue-50 text-blue-600",
                },
                {
                  icon: Phone,
                  title: "Phone / WhatsApp",
                  lines: ["+91 80 4567 8900", "+91 98765 43210", "Toll Free: 1800 354 8338"],
                  color: "bg-green-50 text-green-600",
                },
                {
                  icon: Mail,
                  title: "Email",
                  lines: ["info@eliteeducation.in", "admissions@eliteeducation.in", "visa@eliteeducation.in"],
                  color: "bg-amber-50 text-amber-600",
                },
                {
                  icon: Clock,
                  title: "Working Hours",
                  lines: ["Mon – Fri: 9:00 AM – 7:00 PM", "Saturday: 10:00 AM – 5:00 PM", "Sunday: Closed"],
                  color: "bg-purple-50 text-purple-600",
                },
              ].map((item) => (
                <div key={item.title} className="flex gap-4 p-5 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                  <div className={`w-11 h-11 ${item.color} rounded-xl flex items-center justify-center shrink-0`}>
                    <item.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-bold text-slate-800 text-sm mb-1">{item.title}</div>
                    {item.lines.map((l) => (
                      <div key={l} className="text-slate-500 text-sm">{l}</div>
                    ))}
                  </div>
                </div>
              ))}

              {/* WhatsApp Quick Link */}
              <a
                href="https://wa.me/918045678900?text=Hi%2C%20I%20would%20like%20to%20know%20more%20about%20study%20abroad%20options."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 bg-green-500 hover:bg-green-600 text-white px-5 py-3.5 rounded-xl font-semibold transition-colors w-full justify-center"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
                Chat on WhatsApp
              </a>
            </div>

            {/* Inquiry Form */}
            <div className="lg:col-span-2">
              {submitted ? (
                <div className="h-full flex items-center justify-center">
                  <div className="text-center p-12 bg-green-50 rounded-2xl border border-green-100">
                    <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                    <h3 className="text-2xl font-bold text-slate-800 mb-3">Inquiry Submitted!</h3>
                    <p className="text-slate-600 mb-6 max-w-sm mx-auto">
                      Thank you for reaching out. One of our counselors will contact you within 24 hours.
                    </p>
                    <button
                      onClick={() => { setSubmitted(false); setForm(initialForm); }}
                      className="bg-blue-700 hover:bg-blue-800 text-white px-6 py-3 rounded-xl font-semibold transition-colors inline-flex items-center gap-2"
                    >
                      Submit Another Inquiry <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="bg-slate-50 rounded-2xl p-8 border border-slate-100">
                  <h2 className="text-2xl font-bold text-slate-800 mb-6">Free Consultation Request</h2>
                  <div className="grid sm:grid-cols-2 gap-5 mb-5">
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-1.5" htmlFor="name">Full Name *</label>
                      <input
                        id="name" name="name" type="text" required value={form.name} onChange={handleChange}
                        placeholder="Your full name"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-1.5" htmlFor="email">Email Address *</label>
                      <input
                        id="email" name="email" type="email" required value={form.email} onChange={handleChange}
                        placeholder="your@email.com"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-1.5" htmlFor="phone">Phone Number *</label>
                      <input
                        id="phone" name="phone" type="tel" required value={form.phone} onChange={handleChange}
                        placeholder="+91 98765 43210"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-1.5" htmlFor="country">Preferred Country *</label>
                      <select
                        id="country" name="country" required value={form.country} onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                      >
                        <option value="">Select a country</option>
                        <option>Canada</option>
                        <option>Australia</option>
                        <option>United Kingdom</option>
                        <option>USA</option>
                        <option>Germany</option>
                        <option>Other</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-1.5" htmlFor="course">Course / Field of Study</label>
                      <input
                        id="course" name="course" type="text" value={form.course} onChange={handleChange}
                        placeholder="e.g. Computer Science, MBA"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-1.5" htmlFor="intake">Preferred Intake</label>
                      <select
                        id="intake" name="intake" value={form.intake} onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                      >
                        <option value="">Select intake</option>
                        <option>September 2025</option>
                        <option>January 2026</option>
                        <option>May 2026</option>
                        <option>September 2026</option>
                        <option>Not Sure Yet</option>
                      </select>
                    </div>
                  </div>
                  <div className="mb-6">
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5" htmlFor="message">Your Message</label>
                    <textarea
                      id="message" name="message" rows={4} value={form.message} onChange={handleChange}
                      placeholder="Tell us about your academic background, goals, or any specific questions..."
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-blue-700 hover:bg-blue-800 disabled:bg-blue-400 text-white py-4 rounded-xl font-semibold transition-colors flex items-center justify-center gap-2 text-sm"
                  >
                    {loading ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Submit Inquiry
                      </>
                    )}
                  </button>
                  <p className="text-xs text-slate-400 text-center mt-3">
                    We respect your privacy. Your information will never be shared with third parties.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Google Maps Embed */}
      <section className="bg-slate-100">
        <div className="max-w-7xl mx-auto px-4 pb-4">
          <h2 className="text-2xl font-bold text-slate-800 py-8">Find Us on the Map</h2>
        </div>
        <div className="w-full h-80">
          <iframe
            title="ELITE Education Office Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.9665!2d77.6081!3d12.9716!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDU4JzE3LjgiTiA3N8KwMzYnMjkuMiJF!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>

      {/* FAQ Strip */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-slate-800 mb-8 text-center">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {[
              { q: "How long does the consultation process take?", a: "A typical initial consultation lasts 45–60 minutes. We assess your academic profile, goals, and budget, then provide a detailed roadmap." },
              { q: "Is the initial consultation really free?", a: "Yes! Your first consultation with our counselors is completely free with no obligations. We believe in helping students first." },
              { q: "How early should I contact ELITE Education before my intake?", a: "Ideally 12–18 months before your desired intake. This gives enough time for IELTS/PTE preparation, university shortlisting, applications, and visa processing." },
              { q: "Do you guarantee visa approval?", a: "While no one can guarantee visa approval, our 98% visa success rate reflects our thorough documentation support and expert guidance that minimizes rejection risks." },
            ].map((faq) => (
              <div key={faq.q} className="border border-slate-200 rounded-xl p-5 hover:border-blue-200 transition-colors">
                <h3 className="font-semibold text-slate-800 mb-2 text-sm">{faq.q}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
