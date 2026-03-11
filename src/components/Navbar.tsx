"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, GraduationCap, ChevronDown } from "lucide-react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/destinations", label: "Study Destinations" },
  { href: "/universities", label: "Universities" },
  { href: "/testimonials", label: "Testimonials" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white shadow-lg"
          : "bg-white/95 backdrop-blur-sm shadow-sm"
      }`}
    >
      {/* Top bar */}
      <div className="bg-blue-900 text-white text-sm py-1.5 hidden md:block">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-6">
            <span>📧 info@eliteeducation.com</span>
            <span>📞 +1 (800) ELITE-EDU</span>
          </div>
          <div className="flex items-center gap-4">
            <span>Mon–Sat: 9 AM – 6 PM</span>
            <Link
              href="/contact"
              className="bg-amber-500 hover:bg-amber-400 text-white px-3 py-0.5 rounded text-xs font-semibold transition-colors"
            >
              Book Free Consultation
            </Link>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="bg-blue-700 p-2 rounded-lg group-hover:bg-blue-800 transition-colors">
              <GraduationCap className="text-white w-6 h-6" />
            </div>
            <div>
              <span className="text-xl font-bold text-blue-900">ELITE</span>
              <span className="text-xl font-bold text-amber-500"> Education</span>
              <p className="text-xs text-slate-500 leading-none font-medium hidden sm:block">
                Study Abroad Consultancy
              </p>
            </div>
          </Link>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`nav-link px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                  pathname === link.href
                    ? "text-blue-700 bg-blue-50 active"
                    : "text-slate-700 hover:text-blue-700 hover:bg-blue-50"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/contact"
              className="bg-blue-700 hover:bg-blue-800 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors shadow-md hover:shadow-lg"
            >
              Apply Now
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`lg:hidden bg-white border-t border-slate-100 overflow-hidden transition-all duration-300 ${
          isOpen ? "max-h-screen opacity-100 pb-4" : "max-h-0 opacity-0"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 pt-2 flex flex-col gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`px-4 py-2.5 text-sm font-medium rounded-lg transition-colors ${
                pathname === link.href
                  ? "text-blue-700 bg-blue-50"
                  : "text-slate-700 hover:text-blue-700 hover:bg-blue-50"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-2 border-t border-slate-100 mt-1">
            <Link
              href="/contact"
              className="block bg-blue-700 hover:bg-blue-800 text-white px-4 py-2.5 rounded-lg text-sm font-semibold text-center transition-colors"
            >
              Apply Now
            </Link>
          </div>
          <div className="text-xs text-slate-500 px-4 py-2 space-y-1">
            <p>📧 info@eliteeducation.com</p>
            <p>📞 +1 (800) ELITE-EDU</p>
          </div>
        </div>
      </div>
    </nav>
  );
}
