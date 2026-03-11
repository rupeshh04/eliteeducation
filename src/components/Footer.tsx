import Link from "next/link";
import { GraduationCap, MapPin, Phone, Mail, Clock, Facebook, Twitter, Instagram, Linkedin, Youtube } from "lucide-react";

const destinations = ["Canada", "Australia", "United Kingdom", "USA", "Germany", "New Zealand"];
const services = [
  "Study Visa Assistance",
  "University Admission",
  "IELTS / PTE Coaching",
  "Education Counseling",
  "Documentation Support",
];
const quickLinks = [
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Our Services" },
  { href: "/destinations", label: "Study Destinations" },
  { href: "/universities", label: "Universities" },
  { href: "/testimonials", label: "Testimonials" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact Us" },
];

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="bg-blue-600 p-2 rounded-lg">
                <GraduationCap className="text-white w-6 h-6" />
              </div>
              <div>
                <span className="text-xl font-bold text-white">ELITE</span>
                <span className="text-xl font-bold text-amber-400"> Education</span>
              </div>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed mb-5">
              Your trusted partner for international education. We help students achieve their dreams of studying abroad with expert guidance and personalized support.
            </p>
            <div className="flex gap-3">
              {[
                { icon: Facebook, href: "#", label: "Facebook" },
                { icon: Twitter, href: "#", label: "Twitter" },
                { icon: Instagram, href: "#", label: "Instagram" },
                { icon: Linkedin, href: "#", label: "LinkedIn" },
                { icon: Youtube, href: "#", label: "YouTube" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 bg-slate-800 hover:bg-blue-600 rounded-lg flex items-center justify-center transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-base mb-4 pb-2 border-b border-slate-700">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-400 hover:text-amber-400 text-sm transition-colors flex items-center gap-1.5"
                  >
                    <span className="text-blue-500">›</span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services & Destinations */}
          <div>
            <h3 className="text-white font-semibold text-base mb-4 pb-2 border-b border-slate-700">
              Our Services
            </h3>
            <ul className="space-y-2 mb-5">
              {services.map((s) => (
                <li key={s}>
                  <Link
                    href="/services"
                    className="text-slate-400 hover:text-amber-400 text-sm transition-colors flex items-center gap-1.5"
                  >
                    <span className="text-blue-500">›</span>
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
            <h3 className="text-white font-semibold text-sm mb-2">Top Destinations</h3>
            <div className="flex flex-wrap gap-2">
              {destinations.map((d) => (
                <Link
                  key={d}
                  href="/destinations"
                  className="text-xs bg-slate-800 hover:bg-blue-700 text-slate-300 hover:text-white px-2 py-1 rounded transition-colors"
                >
                  {d}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold text-base mb-4 pb-2 border-b border-slate-700">
              Contact Us
            </h3>
            <ul className="space-y-3">
              <li className="flex gap-3">
                <MapPin className="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5" />
                <span className="text-slate-400 text-sm">
                  Noida<br />
                  Uttar Pradesh, India<br />
                </span>
              </li>
              <li className="flex gap-3 items-center">
                <Phone className="w-4 h-4 text-blue-400 flex-shrink-0" />
                <a href="tel:+18003548338" className="text-slate-400 hover:text-amber-400 text-sm transition-colors">
                  +1 (800) ELITE-EDU
                </a>
              </li>
              <li className="flex gap-3 items-center">
                <Mail className="w-4 h-4 text-blue-400 flex-shrink-0" />
                <a href="mailto:info@eliteeducation.com" className="text-slate-400 hover:text-amber-400 text-sm transition-colors">
                  info@eliteeducation.com
                </a>
              </li>
              <li className="flex gap-3 items-start">
                <Clock className="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5" />
                <span className="text-slate-400 text-sm">
                  Mon – Sat: 9:00 AM – 6:00 PM<br />
                  Sunday: Closed
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 py-5 flex flex-col md:flex-row items-center justify-between gap-3 text-sm text-slate-500">
          <p>© {new Date().getFullYear()} ELITE Education. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="#" className="hover:text-amber-400 transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-amber-400 transition-colors">Terms of Service</Link>
            <Link href="#" className="hover:text-amber-400 transition-colors">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
