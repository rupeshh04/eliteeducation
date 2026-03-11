"use client";

import { useState } from "react";
import Link from "next/link";
import { Star, Quote, ArrowRight, MapPin, GraduationCap, Users, Trophy, TrendingUp } from "lucide-react";

const testimonials = [
  { name: "Priya Sharma", country: "Canada", university: "University of Toronto", course: "Master of Computer Science", year: "2023", rating: 5, avatar: "PS", avatarBg: "bg-blue-600", text: "ELITE Education made my dream of studying in Canada a reality. From choosing the right university to getting my study visa, every step was handled professionally. I got into my first-choice university with a partial scholarship!" },
  { name: "Rahul Mehta", country: "Australia", university: "University of Melbourne", course: "MBA – Finance", year: "2022", rating: 5, avatar: "RM", avatarBg: "bg-green-600", text: "I was confused about which MBA program to choose and ELITE&apos;s counselors guided me perfectly. They helped me shortlist universities, prepare my SOP, and even prepared me for the interview. Couldn&apos;t have done it without them." },
  { name: "Anjali Patel", country: "United Kingdom", university: "University of Manchester", course: "MSc Data Science", year: "2023", rating: 5, avatar: "AP", avatarBg: "bg-purple-600", text: "The IELTS coaching at ELITE was excellent – I scored 7.5 on my first attempt after just 2 months of preparation. Their visa guidance was spot on too. I&apos;m now studying at Manchester and loving every moment!" },
  { name: "Vikram Singh", country: "USA", university: "Arizona State University", course: "MS Computer Engineering", year: "2022", rating: 4, avatar: "VS", avatarBg: "bg-red-600", text: "ELITE&apos;s team was very thorough with my profile evaluation. They honestly told me which universities fit my profile and helped me secure admission in three universities. Great counselors, very patient and professional." },
  { name: "Neha Kapoor", country: "Germany", university: "Technical University of Munich", course: "M.Sc. Mechanical Engineering", year: "2023", rating: 5, avatar: "NK", avatarBg: "bg-orange-600", text: "Studying in Germany tuition-free was my dream and ELITE made it happen. They handled everything – blocked account, health insurance, visa documentation. Their Germany team is incredibly knowledgeable!" },
  { name: "Amit Kumar", country: "Canada", university: "University of Waterloo", course: "Master of Data Analytics", year: "2021", rating: 5, avatar: "AK", avatarBg: "bg-teal-600", text: "I got into Waterloo with a co-op program which was exactly what I needed for industry exposure. ELITE&apos;s counselors clearly understand the Canadian education system deeply. Highly recommend them!" },
  { name: "Sneha Reddy", country: "Australia", university: "UNSW Sydney", course: "Master of Engineering", year: "2023", rating: 5, avatar: "SR", avatarBg: "bg-pink-600", text: "The documentation support I got was fantastic. They had a checklist for everything and made sure my application was error-free. Got my student visa in under 3 weeks. Thank you ELITE Education!" },
  { name: "Rohan Gupta", country: "United Kingdom", university: "University of Edinburgh", course: "MSc Artificial Intelligence", year: "2022", rating: 4, avatar: "RG", avatarBg: "bg-indigo-600", text: "What I appreciated most was their honest advice. They didn&apos;t oversell – they told me exactly what was achievable with my profile. Edinburgh was a perfect fit and I&apos;m grateful for their guidance." },
  { name: "Divya Nair", country: "Canada", university: "Simon Fraser University", course: "MSc Health Sciences", year: "2023", rating: 5, avatar: "DN", avatarBg: "bg-amber-600", text: "ELITE&apos;s PTE coaching helped me get 79+ in all sections. Their mock tests and feedback sessions really boosted my confidence. Within 6 months of starting my journey with ELITE, I had my visa in hand!" },
];

const stats = [
  { icon: Users, value: "5,000+", label: "Students Placed" },
  { icon: GraduationCap, value: "98%", label: "Visa Success Rate" },
  { icon: Trophy, value: "200+", label: "Partner Universities" },
  { icon: TrendingUp, value: "15+", label: "Countries Covered" },
];

export default function TestimonialsPage() {
  const [filter, setFilter] = useState("All");
  const countries = ["All", "Canada", "Australia", "United Kingdom", "USA", "Germany"];
  const filtered = filter === "All" ? testimonials : testimonials.filter((t) => t.country === filter);

  return (
    <>
      {/* Hero */}
      <section className="hero-gradient pt-32 pb-20 relative">
        <div className="max-w-7xl mx-auto px-4 text-center text-white">
          <Quote className="w-16 h-16 text-amber-400 mx-auto mb-4" />
          <h1 className="text-4xl md:text-5xl font-bold mb-5">
            Student <span className="text-amber-400">Success Stories</span>
          </h1>
          <p className="text-blue-100 text-lg max-w-3xl mx-auto leading-relaxed">
            Hear from thousands of students whose dreams became reality with ELITE Education&apos;s guidance.
            Real students, real stories, real results.
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 40L1440 40L1440 20C1200 40 960 0 720 15C480 30 240 5 0 20L0 40Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* Stats */}
      <section className="py-14 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((s) => (
              <div key={s.label} className="text-center p-6 bg-blue-50 rounded-2xl">
                <s.icon className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                <div className="text-3xl font-bold text-blue-700">{s.value}</div>
                <div className="text-sm text-slate-600 mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Filter */}
      <section className="py-4 bg-slate-50 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap gap-2">
            {countries.map((c) => (
              <button
                key={c}
                onClick={() => setFilter(c)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors cursor-pointer ${
                  filter === c ? "bg-blue-700 text-white" : "bg-white text-slate-700 border border-slate-200 hover:bg-blue-50 hover:text-blue-700"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((t) => (
              <div key={t.name} className="testimonial-card card-hover rounded-2xl p-6 shadow-sm border border-slate-100">
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${i < t.rating ? "text-amber-400 fill-amber-400" : "text-slate-300"}`}
                    />
                  ))}
                </div>
                {/* Text */}
                <p className="text-slate-600 text-sm leading-relaxed mb-5 italic">&ldquo;{t.text}&rdquo;</p>
                {/* Student Info */}
                <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                  <div className={`w-10 h-10 ${t.avatarBg} rounded-full flex items-center justify-center text-white font-bold text-sm shrink-0`}>
                    {t.avatar}
                  </div>
                  <div className="min-w-0">
                    <div className="font-bold text-slate-800 text-sm">{t.name}</div>
                    <div className="flex items-center gap-1 text-xs text-slate-500 truncate">
                      <MapPin className="w-3 h-3 shrink-0" />
                      <span className="truncate">{t.university}</span>
                    </div>
                    <div className="text-xs text-blue-600 font-medium">{t.course} · {t.country} · {t.year}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-blue-900 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-5">Ready to Write Your Own Success Story?</h2>
          <p className="text-blue-200 text-lg mb-8 max-w-2xl mx-auto">
            Join thousands of students who have achieved their study abroad dreams with ELITE Education.
            Book a free consultation today.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="bg-amber-500 hover:bg-amber-600 text-white px-8 py-3.5 rounded-xl font-semibold transition-colors inline-flex items-center gap-2"
            >
              Book Free Consultation <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/destinations"
              className="border-2 border-white/60 hover:border-white text-white px-8 py-3.5 rounded-xl font-semibold transition-colors"
            >
              Explore Destinations
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
