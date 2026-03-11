import type { Metadata } from "next";
import Link from "next/link";
import {
  CheckCircle, Users, Globe, Award, Building2, Target,
  Heart, Lightbulb, Shield, ArrowRight, GraduationCap,
  TrendingUp, Star,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About Us | ELITE Education",
  description:
    "Learn about ELITE Education – our mission, values, and the expert team dedicated to helping students achieve their international education goals.",
};

const team = [
  { name: "Dr. Sarah Johnson", role: "Founder & CEO", experience: "20+ years", expertise: "International Education Policy", avatar: "SJ", color: "bg-blue-600" },
  { name: "Michael Chen", role: "Head of Admissions", experience: "15+ years", expertise: "University Admissions & Applications", avatar: "MC", color: "bg-purple-600" },
  { name: "Priya Kapoor", role: "Visa Specialist", experience: "12+ years", expertise: "Study Visa & Immigration", avatar: "PK", color: "bg-green-600" },
  { name: "David Williams", role: "IELTS Head Trainer", experience: "10+ years", expertise: "IELTS, PTE, TOEFL Coaching", avatar: "DW", color: "bg-amber-600" },
  { name: "Aisha Rahman", role: "Student Counselor", experience: "8+ years", expertise: "Career Guidance & Planning", avatar: "AR", color: "bg-pink-600" },
  { name: "Robert Lee", role: "Scholarship Advisor", experience: "10+ years", expertise: "Scholarships & Financial Aid", avatar: "RL", color: "bg-teal-600" },
];

const values = [
  { icon: Heart, title: "Student-First Approach", desc: "Every decision we make is centered around the best interests of our students.", color: "bg-rose-50 text-rose-600" },
  { icon: Shield, title: "Integrity & Transparency", desc: "We provide honest guidance with no hidden fees or misleading promises.", color: "bg-blue-50 text-blue-600" },
  { icon: Lightbulb, title: "Innovation", desc: "We continuously update our methods and knowledge to serve students better.", color: "bg-amber-50 text-amber-600" },
  { icon: Target, title: "Results-Driven", desc: "Our 98% visa success rate reflects our commitment to achieving outcomes.", color: "bg-green-50 text-green-600" },
];

const milestones = [
  { year: "2010", event: "ELITE Education founded in Toronto, Canada" },
  { year: "2013", event: "Expanded services to include IELTS coaching" },
  { year: "2015", event: "Reached 500+ successful student placements" },
  { year: "2018", event: "Opened 5 new branch offices across Asia" },
  { year: "2020", event: "Launched online counseling platform" },
  { year: "2023", event: "5,000+ students placed in 15+ countries" },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="hero-gradient pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 text-center text-white">
          <p className="text-amber-300 font-semibold text-sm uppercase tracking-wider mb-3">
            About ELITE Education
          </p>
          <h1 className="text-4xl md:text-5xl font-bold mb-5">
            Your Trusted Partner in{" "}
            <span className="text-amber-400">Global Education</span>
          </h1>
          <p className="text-blue-100 text-lg max-w-3xl mx-auto leading-relaxed">
            Since 2010, ELITE Education has been empowering students to access world-class education abroad.
            Our team of 50+ certified counselors has helped over 5,000 students secure their dream university placements.
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 40L1440 40L1440 20C1200 40 960 0 720 15C480 30 240 5 0 20L0 40Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-blue-700 rounded-3xl p-10 text-white">
              <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center mb-6">
                <Target className="w-7 h-7" />
              </div>
              <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
              <p className="text-blue-100 leading-relaxed">
                To democratize access to world-class international education by providing personalized, expert guidance
                that transforms students&apos; aspirations into achievements. We believe talent is universal, and
                opportunity should be too.
              </p>
            </div>
            <div className="bg-amber-500 rounded-3xl p-10 text-white">
              <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center mb-6">
                <Star className="w-7 h-7" />
              </div>
              <h2 className="text-2xl font-bold mb-4">Our Vision</h2>
              <p className="text-amber-50 leading-relaxed">
                To be the most trusted study abroad consultancy globally, recognized for our integrity, expertise,
                and the life-changing outcomes we create for students from every background.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Users, value: "5,000+", label: "Students Placed", color: "text-blue-600" },
              { icon: Building2, value: "200+", label: "Partner Universities", color: "text-purple-600" },
              { icon: Globe, value: "15+", label: "Countries Covered", color: "text-green-600" },
              { icon: Award, value: "98%", label: "Visa Success Rate", color: "text-amber-600" },
            ].map((s) => (
              <div key={s.label} className="bg-white rounded-2xl p-6 text-center shadow-sm border border-slate-100">
                <s.icon className={`w-8 h-8 ${s.color} mx-auto mb-3`} />
                <div className={`text-3xl font-bold ${s.color} mb-1`}>{s.value}</div>
                <p className="text-slate-600 text-sm font-medium">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-14">
            <p className="text-blue-600 font-semibold text-sm uppercase tracking-wider mb-3">What Drives Us</p>
            <h2 className="section-title text-3xl md:text-4xl font-bold text-slate-800">Our Core Values</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => (
              <div key={v.title} className="card-hover bg-white rounded-2xl p-7 border border-slate-100 shadow-sm text-center">
                <div className={`w-14 h-14 ${v.color} rounded-2xl flex items-center justify-center mx-auto mb-5`}>
                  <v.icon className="w-7 h-7" />
                </div>
                <h3 className="text-base font-bold text-slate-800 mb-2">{v.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Journey Timeline */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-14">
            <p className="text-blue-600 font-semibold text-sm uppercase tracking-wider mb-3">Our Story</p>
            <h2 className="section-title text-3xl md:text-4xl font-bold text-slate-800">Our Journey</h2>
          </div>
          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-blue-200 hidden md:block" />
            <div className="space-y-8">
              {milestones.map((m, i) => (
                <div key={m.year} className="flex gap-6 items-start">
                  <div className="flex-shrink-0 w-16 h-16 bg-blue-700 text-white rounded-2xl flex items-center justify-center font-bold text-sm shadow-md z-10 relative">
                    {m.year}
                  </div>
                  <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm flex-1">
                    <p className="text-slate-700 font-medium">{m.event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-14">
            <p className="text-blue-600 font-semibold text-sm uppercase tracking-wider mb-3">Meet the Experts</p>
            <h2 className="section-title text-3xl md:text-4xl font-bold text-slate-800">Our Leadership Team</h2>
            <p className="text-slate-600 mt-5 max-w-2xl mx-auto">
              Our team of certified counselors brings decades of combined experience in international education.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {team.map((member) => (
              <div key={member.name} className="card-hover bg-white rounded-2xl p-6 border border-slate-100 shadow-sm text-center">
                <div className={`w-16 h-16 ${member.color} rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto mb-4`}>
                  {member.avatar}
                </div>
                <h3 className="font-bold text-slate-800 text-base">{member.name}</h3>
                <p className="text-blue-600 font-semibold text-sm mb-1">{member.role}</p>
                <p className="text-slate-500 text-xs mb-3">{member.expertise}</p>
                <div className="inline-flex items-center gap-1 bg-blue-50 text-blue-700 text-xs font-medium px-3 py-1 rounded-full">
                  <Award className="w-3 h-3" />
                  {member.experience} Experience
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <div>
              <p className="text-blue-600 font-semibold text-sm uppercase tracking-wider mb-3">Why We&apos;re Different</p>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-6 leading-tight">
                What Sets ELITE Education Apart
              </h2>
              <div className="space-y-4">
                {[
                  "Personalized one-on-one counseling — not cookie-cutter advise",
                  "Strong relationships with 200+ universities for faster admissions",
                  "98% visa success rate backed by proper documentation",
                  "Post-visa, pre-departure, and post-arrival support",
                  "Scholarship guidance to minimize financial burden",
                  "Transparent fees with no hidden charges",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <p className="text-slate-700 text-sm">{item}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-gradient-to-br from-blue-700 to-blue-900 rounded-3xl p-10 text-white">
              <GraduationCap className="w-16 h-16 text-amber-400 mb-6" />
              <h3 className="text-2xl font-bold mb-4">Start Your Journey Today</h3>
              <p className="text-blue-100 mb-8 leading-relaxed">
                Book a free 30-minute consultation with one of our certified counselors and discover the best path to your dream education.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-white px-6 py-3 rounded-xl font-bold transition-colors"
              >
                Book Free Consultation <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
