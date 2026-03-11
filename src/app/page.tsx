import Link from "next/link";
import {
  ArrowRight, BookOpen, Users, Globe, Award, FileCheck,
  GraduationCap, Star, ChevronRight, CheckCircle, TrendingUp,
  Building2, Calendar,
} from "lucide-react";

function HeroSection() {
  return (
    <section className="hero-gradient min-h-screen flex items-center relative overflow-hidden pt-24">
      <div className="absolute top-20 right-10 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl" />
      <div className="max-w-7xl mx-auto px-4 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-white">
            <div className="inline-flex items-center gap-2 bg-amber-500/20 border border-amber-400/30 text-amber-300 text-sm font-medium px-4 py-2 rounded-full mb-6">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              #1 Trusted Study Abroad Consultancy
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              ELITE Education &ndash;{" "}
              <span className="text-amber-400">Your Gateway</span> to Global Education
            </h1>
            <p className="text-blue-100 text-lg leading-relaxed mb-8 max-w-lg">
              We help ambitious students secure admissions in world-class universities. Expert visa guidance, coaching, and personalized support every step of the way.
            </p>
            <div className="flex flex-wrap gap-4 mb-10">
              <Link
                href="/contact"
                className="bg-amber-500 hover:bg-amber-400 text-white px-8 py-4 rounded-xl font-bold text-base flex items-center gap-2 shadow-lg transition-all duration-300 hover:scale-105"
              >
                Apply Now <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/contact"
                className="bg-white/15 hover:bg-white/25 backdrop-blur-sm text-white border border-white/30 px-8 py-4 rounded-xl font-bold text-base transition-all duration-300 hover:scale-105"
              >
                Free Consultation
              </Link>
            </div>
            <div className="flex flex-wrap gap-6 text-sm text-blue-200">
              {["Free Initial Consultation", "Expert Visa Guidance", "100% Transparent Process"].map(
                (item) => (
                  <div key={item} className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0" />
                    {item}
                  </div>
                )
              )}
            </div>
          </div>
          <div className="relative">
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-8">
              <h2 className="text-white text-xl font-bold mb-6 text-center">Start Your Journey Today</h2>
              <div className="grid grid-cols-2 gap-4 mb-6">
                {[
                  { icon: Users, value: "5,000+", label: "Students Placed" },
                  { icon: Building2, value: "200+", label: "Partner Universities" },
                  { icon: Globe, value: "15+", label: "Study Destinations" },
                  { icon: Award, value: "98%", label: "Visa Success Rate" },
                ].map(({ icon: Icon, value, label }) => (
                  <div key={label} className="bg-white/10 rounded-2xl p-4 text-center border border-white/10">
                    <Icon className="w-6 h-6 text-amber-400 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-white">{value}</div>
                    <div className="text-blue-200 text-xs">{label}</div>
                  </div>
                ))}
              </div>
              <Link
                href="/contact"
                className="block w-full bg-amber-500 hover:bg-amber-400 text-white text-center py-3 rounded-xl font-bold transition-colors"
              >
                Book Free Session
              </Link>
            </div>
            <div className="absolute -top-4 -right-4 bg-green-500 text-white text-xs font-bold px-3 py-2 rounded-full shadow-lg">
              ✓ Trusted Since 2010
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 60L1440 60L1440 30C1200 60 960 0 720 20C480 40 240 10 0 30L0 60Z" fill="white" />
        </svg>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          <div className="relative">
            <div className="bg-gradient-to-br from-blue-100 to-blue-50 rounded-3xl p-8 relative overflow-hidden">
              <div className="relative z-10 text-center py-10">
                <GraduationCap className="w-24 h-24 text-blue-600 mx-auto mb-4" />
                <p className="text-blue-800 font-bold text-2xl">15+ Years of Excellence</p>
                <p className="text-blue-600 mt-2">Transforming Student Futures</p>
              </div>
            </div>
            <div className="absolute -bottom-6 -right-6 bg-white shadow-xl rounded-2xl p-4 border border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-amber-500 rounded-full flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="font-bold text-slate-800 text-sm">5,000+ Students</p>
                  <p className="text-slate-500 text-xs">Successfully Placed</p>
                </div>
              </div>
            </div>
          </div>
          <div>
            <p className="text-blue-600 font-semibold text-sm uppercase tracking-wider mb-3">About ELITE Education</p>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-5 leading-tight">
              Empowering Students to Achieve <span className="text-blue-700">Global Success</span>
            </h2>
            <p className="text-slate-600 leading-relaxed mb-5">
              At ELITE Education, we have been guiding students through every step of their international education journey since 2010. Our certified counselors bring deep expertise and genuine care to every student case.
            </p>
            <div className="grid grid-cols-2 gap-4 mb-8">
              {[
                "Certified Education Counselors", "Direct University Partnerships",
                "Personalized Study Plans", "End-to-End Support",
                "Post-Landing Assistance", "Scholarship Guidance",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2 text-sm text-slate-700">
                  <CheckCircle className="w-4 h-4 text-blue-600 flex-shrink-0" />
                  {item}
                </div>
              ))}
            </div>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 bg-blue-700 hover:bg-blue-800 text-white px-6 py-3 rounded-xl font-semibold transition-colors"
            >
              Learn More About Us <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

const servicesList = [
  { icon: FileCheck, title: "Study Visa Assistance", desc: "Expert support preparing a strong visa application with the highest approval rates.", color: "bg-blue-50 text-blue-600", border: "border-blue-100" },
  { icon: GraduationCap, title: "University Admission", desc: "We match your profile with the right universities and manage your entire application.", color: "bg-purple-50 text-purple-600", border: "border-purple-100" },
  { icon: BookOpen, title: "IELTS / PTE Coaching", desc: "Intensive coaching by certified trainers to achieve your target band score.", color: "bg-green-50 text-green-600", border: "border-green-100" },
  { icon: Users, title: "Education Counseling", desc: "One-on-one sessions to choose the right course, country, and career pathway.", color: "bg-amber-50 text-amber-600", border: "border-amber-100" },
  { icon: Award, title: "Documentation Support", desc: "Complete checklist guidance and verification for all academic documents.", color: "bg-red-50 text-red-600", border: "border-red-100" },
  { icon: Globe, title: "Pre-Departure Briefing", desc: "Comprehensive orientation covering accommodation, banking, and lifestyle abroad.", color: "bg-teal-50 text-teal-600", border: "border-teal-100" },
];

function ServicesSection() {
  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-14">
          <p className="text-blue-600 font-semibold text-sm uppercase tracking-wider mb-3">What We Offer</p>
          <h2 className="section-title text-3xl md:text-4xl font-bold text-slate-800">Our Services</h2>
          <p className="text-slate-600 mt-5 max-w-2xl mx-auto">
            Comprehensive support at every stage of your international education journey.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {servicesList.map((s) => (
            <div key={s.title} className={`card-hover bg-white rounded-2xl p-7 border ${s.border} shadow-sm`}>
              <div className={`w-14 h-14 ${s.color} rounded-2xl flex items-center justify-center mb-5`}>
                <s.icon className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-bold text-slate-800 mb-2">{s.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-4">{s.desc}</p>
              <Link href="/services" className="text-blue-600 hover:text-blue-800 text-sm font-semibold flex items-center gap-1 transition-colors">
                Learn More <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link href="/services" className="inline-flex items-center gap-2 bg-blue-700 hover:bg-blue-800 text-white px-8 py-3.5 rounded-xl font-semibold transition-colors shadow-md">
            View All Services <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}

const destinationsList = [
  { name: "Canada", flag: "🇨🇦", universities: "100+", highlight: "Post-Study Work Visa", bg: "from-red-700 to-red-900" },
  { name: "Australia", flag: "🇦🇺", universities: "43", highlight: "2-Year Work Rights", bg: "from-yellow-600 to-yellow-800" },
  { name: "United Kingdom", flag: "🇬🇧", universities: "160+", highlight: "Graduate Route Visa", bg: "from-blue-700 to-blue-900" },
  { name: "USA", flag: "🇺🇸", universities: "4,000+", highlight: "3-Year OPT Extension", bg: "from-indigo-700 to-indigo-900" },
  { name: "Germany", flag: "🇩🇪", universities: "400+", highlight: "18-Month Job Seeker Visa", bg: "from-slate-700 to-slate-900" },
];

function DestinationsSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-14">
          <p className="text-blue-600 font-semibold text-sm uppercase tracking-wider mb-3">Explore the World</p>
          <h2 className="section-title text-3xl md:text-4xl font-bold text-slate-800">Top Study Destinations</h2>
          <p className="text-slate-600 mt-5 max-w-2xl mx-auto">
            Choose from the world&apos;s most sought-after study destinations, each offering unique career opportunities.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          {destinationsList.map((d) => (
            <Link key={d.name} href="/destinations" className={`card-hover bg-gradient-to-br ${d.bg} rounded-2xl p-6 text-white group block`}>
              <h3 className="text-lg font-bold mb-1">{d.flag} {d.name}</h3>
              <p className="text-white/70 text-xs mb-3">{d.universities} Universities</p>
              <p className="bg-white/15 rounded-lg px-2 py-1 text-xs font-medium text-white">✓ {d.highlight}</p>
              <div className="mt-3 text-xs text-white/60 group-hover:text-white/90 flex items-center gap-1 transition-colors">
                Explore <ChevronRight className="w-3 h-3" />
              </div>
            </Link>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link href="/destinations" className="inline-flex items-center gap-2 border-2 border-blue-700 text-blue-700 hover:bg-blue-700 hover:text-white px-8 py-3.5 rounded-xl font-semibold transition-all">
            Explore All Destinations <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}

const statsList = [
  { icon: Users, value: "5,000+", label: "Students Placed", desc: "Helped students realize their global education dreams" },
  { icon: Building2, value: "200+", label: "Partner Universities", desc: "Top-ranked universities across 15+ countries" },
  { icon: Globe, value: "15+", label: "Countries", desc: "Helping students in every top study destination" },
  { icon: Award, value: "98%", label: "Visa Success Rate", desc: "Industry-leading approval rate for student visas" },
];

function StatsSection() {
  return (
    <section className="py-20 bg-gradient-to-br from-blue-900 to-blue-800 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">Our Impact in Numbers</h2>
          <p className="text-blue-200 max-w-xl mx-auto">Over 15 years of dedication to student success.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {statsList.map((s) => (
            <div key={s.label} className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-7 text-center">
              <div className="w-14 h-14 bg-amber-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <s.icon className="w-7 h-7 text-white" />
              </div>
              <div className="text-4xl font-bold text-white mb-1">{s.value}</div>
              <div className="text-amber-300 font-semibold text-base mb-2">{s.label}</div>
              <p className="text-blue-200 text-xs">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const testimonialsList = [
  { name: "Priya Sharma", country: "Canada", flag: "🇨🇦", course: "MBA – University of Toronto", rating: 5, text: "ELITE Education made my Canadian dream a reality. From SOP writing to visa approval, they were with me every step!", avatar: "PS", avatarBg: "bg-purple-500" },
  { name: "Rahul Verma", country: "Australia", flag: "🇦🇺", course: "IT – University of Melbourne", rating: 5, text: "Exceptional service! The counselors at ELITE are knowledgeable and care about student success. My visa was approved in 3 weeks!", avatar: "RV", avatarBg: "bg-blue-500" },
  { name: "Ananya Patel", country: "UK", flag: "🇬🇧", course: "Finance – LSE London", rating: 5, text: "I applied elsewhere before but got rejected. ELITE rebuilt my entire application strategy and I got into LSE on the first try!", avatar: "AP", avatarBg: "bg-green-500" },
];

function TestimonialsSection() {
  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-14">
          <p className="text-blue-600 font-semibold text-sm uppercase tracking-wider mb-3">Student Stories</p>
          <h2 className="section-title text-3xl md:text-4xl font-bold text-slate-800">What Our Students Say</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {testimonialsList.map((t) => (
            <div key={t.name} className="testimonial-card card-hover rounded-2xl p-7 shadow-sm">
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-slate-700 text-sm leading-relaxed mb-6 italic">&ldquo;{t.text}&rdquo;</p>
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 ${t.avatarBg} rounded-full flex items-center justify-center text-white font-bold text-sm`}>
                  {t.avatar}
                </div>
                <div>
                  <p className="font-bold text-slate-800 text-sm">{t.name}</p>
                  <p className="text-slate-500 text-xs">{t.course}</p>
                  <p className="text-blue-600 text-xs font-medium">{t.flag} Studying in {t.country}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link href="/testimonials" className="inline-flex items-center gap-2 text-blue-700 hover:text-blue-900 font-semibold transition-colors">
            Read More Success Stories <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}

const blogsList = [
  { title: "Top 10 Scholarships for Indian Students in Canada 2025", excerpt: "Discover the most lucrative scholarship opportunities for Indian students planning to study in Canada.", category: "Scholarships", date: "March 5, 2025", readTime: "5 min read", categoryColor: "bg-green-100 text-green-700" },
  { title: "IELTS vs PTE: Which English Test Should You Choose?", excerpt: "A comprehensive comparison to help you decide which test aligns with your strengths and university requirements.", category: "Test Prep", date: "February 20, 2025", readTime: "7 min read", categoryColor: "bg-blue-100 text-blue-700" },
  { title: "Student Visa Guide: Australia 2025 Step-by-Step", excerpt: "Everything you need to know about applying for an Australian student visa, from eligibility to arrival.", category: "Visa Guide", date: "February 10, 2025", readTime: "8 min read", categoryColor: "bg-amber-100 text-amber-700" },
];

function BlogSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-14">
          <p className="text-blue-600 font-semibold text-sm uppercase tracking-wider mb-3">Expert Insights</p>
          <h2 className="section-title text-3xl md:text-4xl font-bold text-slate-800">Latest Blog and Resources</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {blogsList.map((b) => (
            <Link key={b.title} href="/blog" className="card-hover bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-sm block">
              <div className="h-40 bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center">
                <BookOpen className="w-16 h-16 text-blue-400" />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${b.categoryColor}`}>{b.category}</span>
                  <span className="text-slate-400 text-xs">{b.readTime}</span>
                </div>
                <h3 className="font-bold text-slate-800 text-base leading-snug mb-2">{b.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-4">{b.excerpt}</p>
                <div className="flex items-center gap-1 text-slate-400 text-xs">
                  <Calendar className="w-3.5 h-3.5" />
                  {b.date}
                </div>
              </div>
            </Link>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link href="/blog" className="inline-flex items-center gap-2 bg-blue-700 hover:bg-blue-800 text-white px-8 py-3.5 rounded-xl font-semibold transition-colors shadow-md">
            Visit Our Blog <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="py-20 bg-gradient-to-r from-blue-800 to-blue-900 relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-5">
          Ready to Start Your Global Education Journey?
        </h2>
        <p className="text-blue-200 text-lg mb-8 max-w-2xl mx-auto">
          Book a free consultation with our expert counselors today and take the first step towards your dream university.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link href="/contact" className="bg-amber-500 hover:bg-amber-400 text-white px-8 py-4 rounded-xl font-bold flex items-center gap-2 shadow-lg transition-all hover:scale-105">
            Book Free Consultation <ArrowRight className="w-5 h-5" />
          </Link>
          <Link href="/contact" className="bg-white/15 hover:bg-white/25 text-white border border-white/30 px-8 py-4 rounded-xl font-bold transition-all hover:scale-105">
            Apply Now
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <DestinationsSection />
      <StatsSection />
      <TestimonialsSection />
      <BlogSection />
      <CTASection />
    </>
  );
}
