import type { Metadata } from "next";
import Link from "next/link";
import { GraduationCap, ArrowRight, MapPin, Globe, Award, Star, ExternalLink } from "lucide-react";

export const metadata: Metadata = {
  title: "Partner Universities | ELITE Education",
  description:
    "Explore our 200+ partner universities across Canada, Australia, UK, USA, and Germany. Find your ideal institution with ELITE Education.",
};

const universities = [
  // Canada
  { name: "University of Toronto", country: "Canada", flag: "🇨🇦", location: "Toronto, ON", ranking: "#1 in Canada", type: "Public", courses: ["Engineering", "Business", "Medicine", "Computer Science"], acceptance: "43%", color: "border-red-200 bg-red-50" },
  { name: "University of British Columbia", country: "Canada", flag: "🇨🇦", location: "Vancouver, BC", ranking: "#2 in Canada", type: "Public", courses: ["Forestry", "Law", "Arts", "Science"], acceptance: "52%", color: "border-red-200 bg-red-50" },
  { name: "McGill University", country: "Canada", flag: "🇨🇦", location: "Montreal, QC", ranking: "#3 in Canada", type: "Public", courses: ["Medicine", "Law", "Music", "Engineering"], acceptance: "46%", color: "border-red-200 bg-red-50" },
  { name: "University of Waterloo", country: "Canada", flag: "🇨🇦", location: "Waterloo, ON", ranking: "#4 in Canada", type: "Public", courses: ["Computer Science", "Engineering", "Math"], acceptance: "53%", color: "border-red-200 bg-red-50" },

  // Australia
  { name: "University of Melbourne", country: "Australia", flag: "🇦🇺", location: "Melbourne, VIC", ranking: "#1 in Australia", type: "Public", courses: ["Medicine", "Law", "Arts", "Commerce"], acceptance: "70%", color: "border-yellow-200 bg-yellow-50" },
  { name: "Australian National University", country: "Australia", flag: "🇦🇺", location: "Canberra, ACT", ranking: "#2 in Australia", type: "Public", courses: ["Arts", "Science", "Law", "Policy"], acceptance: "35%", color: "border-yellow-200 bg-yellow-50" },
  { name: "University of Sydney", country: "Australia", flag: "🇦🇺", location: "Sydney, NSW", ranking: "#3 in Australia", type: "Public", courses: ["Business", "Engineering", "Health", "Arts"], acceptance: "30%", color: "border-yellow-200 bg-yellow-50" },
  { name: "UNSW Sydney", country: "Australia", flag: "🇦🇺", location: "Sydney, NSW", ranking: "#4 in Australia", type: "Public", courses: ["Engineering", "Business", "Law", "Medicine"], acceptance: "40%", color: "border-yellow-200 bg-yellow-50" },

  // UK
  { name: "University of Oxford", country: "United Kingdom", flag: "🇬🇧", location: "Oxford, England", ranking: "#1 in UK", type: "Public", courses: ["PPE", "Medicine", "Law", "Sciences"], acceptance: "17%", color: "border-blue-200 bg-blue-50" },
  { name: "University of Cambridge", country: "United Kingdom", flag: "🇬🇧", location: "Cambridge, England", ranking: "#2 in UK", type: "Public", courses: ["Mathematics", "Natural Science", "Engineering"], acceptance: "21%", color: "border-blue-200 bg-blue-50" },
  { name: "Imperial College London", country: "United Kingdom", flag: "🇬🇧", location: "London, England", ranking: "#3 in UK", type: "Public", courses: ["Engineering", "Medicine", "Business", "Sciences"], acceptance: "14%", color: "border-blue-200 bg-blue-50" },
  { name: "London School of Economics", country: "United Kingdom", flag: "🇬🇧", location: "London, England", ranking: "Top 10 UK", type: "Public", courses: ["Economics", "Finance", "Politics", "Law"], acceptance: "13%", color: "border-blue-200 bg-blue-50" },

  // USA
  { name: "Massachusetts Institute of Technology", country: "USA", flag: "🇺🇸", location: "Cambridge, MA", ranking: "#1 in USA", type: "Private", courses: ["Engineering", "Computer Science", "Physics", "Management"], acceptance: "4%", color: "border-indigo-200 bg-indigo-50" },
  { name: "Stanford University", country: "USA", flag: "🇺🇸", location: "Stanford, CA", ranking: "#3 in USA", type: "Private", courses: ["Computer Science", "Business", "Law", "Medicine"], acceptance: "4%", color: "border-indigo-200 bg-indigo-50" },
  { name: "University of California, Berkeley", country: "USA", flag: "🇺🇸", location: "Berkeley, CA", ranking: "Top 5 Public US", type: "Public", courses: ["Engineering", "Business", "Law", "Arts"], acceptance: "14%", color: "border-indigo-200 bg-indigo-50" },

  // Germany
  { name: "Technical University of Munich", country: "Germany", flag: "🇩🇪", location: "Munich, Bavaria", ranking: "#1 in Germany", type: "Public", courses: ["Engineering", "Computer Science", "Natural Sciences"], acceptance: "40%", color: "border-slate-200 bg-slate-50" },
  { name: "Ludwig Maximilian University", country: "Germany", flag: "🇩🇪", location: "Munich, Bavaria", ranking: "#2 in Germany", type: "Public", courses: ["Medicine", "Law", "Arts", "Natural Sciences"], acceptance: "45%", color: "border-slate-200 bg-slate-50" },
  { name: "Heidelberg University", country: "Germany", flag: "🇩🇪", location: "Heidelberg, BW", ranking: "#3 in Germany", type: "Public", courses: ["Life Sciences", "Medicine", "Law", "Social Sciences"], acceptance: "35%", color: "border-slate-200 bg-slate-50" },
];

const countries = ["All", "Canada", "Australia", "United Kingdom", "USA", "Germany"];

export default function UniversitiesPage() {
  return (
    <>
      {/* Hero */}
      <section className="hero-gradient pt-32 pb-20 relative">
        <div className="max-w-7xl mx-auto px-4 text-center text-white">
          <GraduationCap className="w-16 h-16 text-amber-400 mx-auto mb-4" />
          <h1 className="text-4xl md:text-5xl font-bold mb-5">
            Our <span className="text-amber-400">Partner Universities</span>
          </h1>
          <p className="text-blue-100 text-lg max-w-3xl mx-auto leading-relaxed">
            We have direct partnerships with 200+ top-ranked universities across 15+ countries.
            Browse through our featured partners to find your ideal institution.
          </p>
          <div className="flex flex-wrap justify-center gap-6 mt-8 text-sm">
            <div className="bg-white/15 px-4 py-2 rounded-full">200+ Partner Universities</div>
            <div className="bg-white/15 px-4 py-2 rounded-full">15+ Countries</div>
            <div className="bg-white/15 px-4 py-2 rounded-full">Direct Application Support</div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 40L1440 40L1440 20C1200 40 960 0 720 15C480 30 240 5 0 20L0 40Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* Country Filter Tabs (visual only) */}
      <section className="py-6 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap gap-2">
            {countries.map((c) => (
              <span
                key={c}
                className={`px-4 py-2 rounded-full text-sm font-medium cursor-pointer transition-colors ${
                  c === "All" ? "bg-blue-700 text-white" : "bg-slate-100 text-slate-700 hover:bg-blue-50 hover:text-blue-700"
                }`}
              >
                {c}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* University Cards */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {universities.map((u) => (
              <div key={u.name} className={`card-hover border-2 ${u.color} rounded-2xl p-6 bg-white shadow-sm`}>
                <div className="flex items-start justify-between mb-4">
                  <span className="text-3xl">{u.flag}</span>
                  <span className="text-xs font-medium bg-blue-100 text-blue-700 px-2.5 py-1 rounded-full">
                    {u.type}
                  </span>
                </div>
                <h3 className="font-bold text-slate-800 text-base mb-1 leading-snug">{u.name}</h3>
                <div className="flex items-center gap-1 text-slate-500 text-xs mb-1">
                  <MapPin className="w-3 h-3" />
                  {u.location}
                </div>
                <div className="flex items-center gap-1 text-blue-600 text-xs font-semibold mb-4">
                  <Award className="w-3 h-3" />
                  {u.ranking}
                </div>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {u.courses.map((c) => (
                    <span key={c} className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-md">
                      {c}
                    </span>
                  ))}
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                  <span className="text-xs text-slate-500">
                    Acceptance: <span className="font-semibold text-slate-700">{u.acceptance}</span>
                  </span>
                  <Link
                    href="/contact"
                    className="text-blue-600 hover:text-blue-800 text-xs font-semibold flex items-center gap-1 transition-colors"
                  >
                    Apply <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* View More */}
          <div className="text-center mt-12">
            <div className="bg-white rounded-2xl border border-slate-200 p-8 max-w-2xl mx-auto shadow-sm">
              <Globe className="w-12 h-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-slate-800 mb-2">200+ More Partner Universities</h3>
              <p className="text-slate-600 text-sm mb-6">
                We work with hundreds more universities worldwide. Contact us to get a personalized list of
                universities matching your profile and academic goals.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-blue-700 hover:bg-blue-800 text-white px-6 py-3 rounded-xl font-semibold transition-colors"
              >
                Get Personalized University List <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits of Our Partnerships */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-14">
            <p className="text-blue-600 font-semibold text-sm uppercase tracking-wider mb-3">Why It Matters</p>
            <h2 className="section-title text-3xl md:text-4xl font-bold text-slate-800">
              Benefits of Our University Partnerships
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Award, title: "Direct Admission", desc: "Fast-track applications with priority processing for our students.", color: "bg-blue-50 text-blue-600" },
              { icon: Star, title: "Exclusive Scholarships", desc: "Access to scholarships only available through our partnership network.", color: "bg-amber-50 text-amber-600" },
              { icon: GraduationCap, title: "Admission Support", desc: "University representatives available for direct student queries.", color: "bg-green-50 text-green-600" },
              { icon: Globe, title: "Credit Transfers", desc: "Recognized credit transfer pathways between our partner institutions.", color: "bg-purple-50 text-purple-600" },
            ].map((b) => (
              <div key={b.title} className="card-hover bg-white rounded-2xl p-6 border border-slate-100 shadow-sm text-center">
                <div className={`w-14 h-14 ${b.color} rounded-2xl flex items-center justify-center mx-auto mb-4`}>
                  <b.icon className="w-7 h-7" />
                </div>
                <h3 className="font-bold text-slate-800 mb-2">{b.title}</h3>
                <p className="text-slate-600 text-sm">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
