import type { Metadata } from "next";
import Link from "next/link";
import {
  FileCheck, GraduationCap, BookOpen, Users, Award, Globe,
  CheckCircle, ArrowRight, Clock, Star, ChevronRight,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Our Services | ELITE Education",
  description:
    "Explore ELITE Education's comprehensive study abroad services including visa assistance, university admission, IELTS coaching, and more.",
};

const services = [
  {
    icon: FileCheck,
    title: "Study Visa Assistance",
    shortDesc: "Expert visa guidance with 98% success rate",
    desc: "Our visa specialists have in-depth knowledge of immigration laws and documentation requirements for all major study destinations. We guide you through every step to ensure a successful visa application.",
    features: [
      "Visa eligibility assessment",
      "Document checklist and verification",
      "SOP and cover letter writing",
      "Mock interview preparation",
      "Application tracking and follow-up",
      "Appeal support if required",
    ],
    color: "bg-blue-600",
    lightColor: "bg-blue-50 text-blue-600",
    countries: ["Canada", "Australia", "UK", "USA", "Germany"],
  },
  {
    icon: GraduationCap,
    title: "University Admission",
    shortDesc: "Get into your dream university with expert support",
    desc: "We leverage our partnerships with 200+ universities worldwide to match you with the right institution. Our admission experts guide you from course selection to final enrollment.",
    features: [
      "Profile evaluation & shortlisting",
      "Course & university selection",
      "Application portal assistance",
      "Statement of Purpose writing",
      "Reference letters guidance",
      "Scholarship identification",
    ],
    color: "bg-purple-600",
    lightColor: "bg-purple-50 text-purple-600",
    countries: ["200+ Universities", "15+ Countries"],
  },
  {
    icon: BookOpen,
    title: "IELTS / PTE Coaching",
    shortDesc: "Achieve your target score with certified trainers",
    desc: "Our certified IELTS and PTE trainers use proven techniques and extensive practice materials to help you achieve your target score. We offer both online and in-person classes.",
    features: [
      "Diagnostic assessment test",
      "Customized study plan",
      "Module-wise intensive training",
      "Daily practice tests",
      "One-on-one feedback sessions",
      "Score improvement guarantee",
    ],
    color: "bg-green-600",
    lightColor: "bg-green-50 text-green-600",
    countries: ["IELTS", "PTE Academic", "TOEFL"],
  },
  {
    icon: Users,
    title: "Education Counseling",
    shortDesc: "Personalized guidance to the right path",
    desc: "Our certified education counselors provide comprehensive career and course guidance to help you make informed decisions about your international education journey.",
    features: [
      "Career pathway analysis",
      "Course & program selection",
      "Country comparison & advice",
      "Cost of education planning",
      "Intake & deadline planning",
      "Ongoing support sessions",
    ],
    color: "bg-amber-600",
    lightColor: "bg-amber-50 text-amber-600",
    countries: ["Free Initial Session", "Ongoing Support"],
  },
  {
    icon: Award,
    title: "Documentation Support",
    shortDesc: "Stress-free document preparation and verification",
    desc: "We provide end-to-end documentation support, ensuring all your academic and personal documents meet the requirements of your chosen university and visa authority.",
    features: [
      "Document checklist preparation",
      "Attestation and notarization guidance",
      "Transcript evaluation support",
      "Financial document preparation",
      "Medical and police clearance",
      "Document courier assistance",
    ],
    color: "bg-red-600",
    lightColor: "bg-red-50 text-red-600",
    countries: ["All Documents", "All Countries"],
  },
  {
    icon: Globe,
    title: "Pre-Departure & Post-Landing",
    shortDesc: "Complete support before and after your departure",
    desc: "Our support does not end with visa approval. We provide comprehensive pre-departure briefings and connect you with our post-landing support network in your destination country.",
    features: [
      "Pre-departure orientation sessions",
      "Accommodation assistance",
      "Airport pickup coordination",
      "Bank account opening guidance",
      "SIM card and transport setup",
      "Community network connections",
    ],
    color: "bg-teal-600",
    lightColor: "bg-teal-50 text-teal-600",
    countries: ["All Destinations", "Post-Landing"],
  },
];

const process = [
  { step: "01", title: "Free Consultation", desc: "Book a free session with our counselors to discuss your goals and eligibility." },
  { step: "02", title: "Profile Assessment", desc: "We evaluate your academic background, financial capacity, and career goals." },
  { step: "03", title: "Application & Admission", desc: "We prepare and submit your university applications to shortlisted institutions." },
  { step: "04", title: "Visa Application", desc: "Our visa experts prepare your complete visa file and guide you through the process." },
  { step: "05", title: "Pre-Departure", desc: "We provide a briefing on accommodation, finances, culture, and arrival procedures." },
  { step: "06", title: "Post-Landing Support", desc: "Our team stays connected to assist you after you arrive in your new country." },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="hero-gradient pt-32 pb-20 relative">
        <div className="max-w-7xl mx-auto px-4 text-center text-white">
          <p className="text-amber-300 font-semibold text-sm uppercase tracking-wider mb-3">
            Complete Study Abroad Support
          </p>
          <h1 className="text-4xl md:text-5xl font-bold mb-5">
            Our <span className="text-amber-400">Services</span>
          </h1>
          <p className="text-blue-100 text-lg max-w-3xl mx-auto leading-relaxed">
            From your first consultation to settling in your new country — we provide end-to-end support
            designed to make your study abroad journey as smooth as possible.
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 40L1440 40L1440 20C1200 40 960 0 720 15C480 30 240 5 0 20L0 40Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="space-y-16">
            {services.map((s, i) => (
              <div
                key={s.title}
                className={`grid lg:grid-cols-2 gap-12 items-center ${i % 2 === 1 ? "lg:flex-row-reverse" : ""}`}
              >
                <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                  <div className={`w-16 h-16 ${s.color} rounded-2xl flex items-center justify-center mb-6`}>
                    <s.icon className="w-8 h-8 text-white" />
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold text-slate-800 mb-3">{s.title}</h2>
                  <p className="text-blue-600 font-semibold text-sm mb-4">{s.shortDesc}</p>
                  <p className="text-slate-600 leading-relaxed mb-6">{s.desc}</p>
                  <Link
                    href="/contact"
                    className={`inline-flex items-center gap-2 ${s.color} hover:opacity-90 text-white px-6 py-3 rounded-xl font-semibold transition-all`}
                  >
                    Get Started <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
                <div className={`bg-slate-50 rounded-3xl p-8 ${i % 2 === 1 ? "lg:order-1" : ""}`}>
                  <h3 className="font-bold text-slate-800 mb-5 text-lg">What&apos;s Included</h3>
                  <div className="grid grid-cols-1 gap-3 mb-6">
                    {s.features.map((f) => (
                      <div key={f} className="flex items-center gap-3">
                        <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                        <span className="text-slate-700 text-sm">{f}</span>
                      </div>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-200">
                    {s.countries.map((c) => (
                      <span key={c} className={`text-xs font-medium px-3 py-1.5 rounded-full ${s.lightColor}`}>
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-14">
            <p className="text-blue-600 font-semibold text-sm uppercase tracking-wider mb-3">How It Works</p>
            <h2 className="section-title text-3xl md:text-4xl font-bold text-slate-800">Our 6-Step Process</h2>
            <p className="text-slate-600 mt-5 max-w-2xl mx-auto">
              A structured, transparent approach that ensures the best possible outcome for every student.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {process.map((p) => (
              <div key={p.step} className="card-hover bg-white rounded-2xl p-7 shadow-sm border border-slate-100 relative">
                <div className="text-5xl font-black text-blue-100 mb-4">{p.step}</div>
                <h3 className="font-bold text-slate-800 text-lg mb-2">{p.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing CTA */}
      <section className="py-20 bg-blue-700">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-5">
            Ready to Begin Your Journey?
          </h2>
          <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
            Start with a free 30-minute consultation. No commitment required.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="bg-amber-500 hover:bg-amber-400 text-white px-8 py-4 rounded-xl font-bold flex items-center gap-2 shadow-lg transition-all hover:scale-105"
            >
              Book Free Consultation <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/contact"
              className="bg-white/15 hover:bg-white/25 text-white border border-white/30 px-8 py-4 rounded-xl font-bold transition-all"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
