import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight, CheckCircle, Globe, GraduationCap,
  Briefcase, DollarSign, Clock, Users,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Study Destinations | ELITE Education",
  description:
    "Explore top study destinations including Canada, Australia, UK, USA, and Germany with ELITE Education's expert guidance.",
};

const destinations = [
  {
    name: "Canada",
    flag: "🇨🇦",
    tagline: "The Land of Opportunities",
    bg: "from-red-600 to-red-800",
    description:
      "Canada is one of the most popular study destinations offering world-class education, multicultural society, and excellent post-study work opportunities. Known for its welcoming immigration policies, Canada is the top choice for international students.",
    universities: "100+",
    avgTuition: "CAD 15,000 – 35,000/year",
    postStudyWork: "Up to 3 years (PGWP)",
    avgLivingCost: "CAD 12,000 – 18,000/year",
    highlights: [
      "Post-Graduation Work Permit (PGWP)",
      "PR pathway through Express Entry",
      "Safe and multicultural environment",
      "Strong healthcare system",
      "World-ranked universities like UofT, UBC, McGill",
      "Co-op and internship opportunities",
    ],
    topUniversities: ["University of Toronto", "UBC", "McGill University", "University of Waterloo", "McMaster University"],
    popularCourses: ["Engineering", "Business", "Computer Science", "Health Sciences", "Arts"],
    intakes: ["September (Main)", "January", "May"],
  },
  {
    name: "Australia",
    flag: "🇦🇺",
    tagline: "World-Class Education, Sunny Lifestyle",
    bg: "from-yellow-600 to-orange-700",
    description:
      "Australia offers a high quality of life, world-ranked universities, and a welcoming environment for international students. With 20-hour per week work rights during study and extended post-study work visas, it remains a top destination.",
    universities: "43 Public Universities",
    avgTuition: "AUD 20,000 – 45,000/year",
    postStudyWork: "2–4 years (Graduate Visa)",
    avgLivingCost: "AUD 20,000 – 27,000/year",
    highlights: [
      "20 hours/week work rights during study",
      "Graduate Visa for 2-4 years",
      "8 universities in global top 100",
      "Strong international student community",
      "Pathway to permanent residency",
      "Excellent quality of life",
    ],
    topUniversities: ["University of Melbourne", "ANU", "University of Sydney", "UNSW", "University of Queensland"],
    popularCourses: ["Nursing", "Engineering", "IT", "Business", "Education"],
    intakes: ["February (Main)", "July"],
  },
  {
    name: "United Kingdom",
    flag: "🇬🇧",
    tagline: "Prestige, Heritage, and Excellence",
    bg: "from-blue-700 to-blue-900",
    description:
      "The UK is home to some of the world's oldest and most prestigious universities. With shorter degree durations and the Graduate Route visa offering 2 years of post-study work, the UK continues to attract thousands of international students each year.",
    universities: "160+",
    avgTuition: "GBP 12,000 – 38,000/year",
    postStudyWork: "2 years (Graduate Route)",
    avgLivingCost: "GBP 10,000 – 18,000/year",
    highlights: [
      "Graduate Route Visa: 2 years work rights",
      "1-year Masters: faster, cost-effective",
      "Oxford, Cambridge, Imperial, UCL",
      "Rich multicultural experience",
      "Strong alumni networks worldwide",
      "QS Top 10 universities",
    ],
    topUniversities: ["University of Oxford", "University of Cambridge", "Imperial College", "UCL", "LSE"],
    popularCourses: ["Law", "Finance", "Medicine", "Engineering", "Arts & Humanities"],
    intakes: ["September (Main)", "January"],
  },
  {
    name: "USA",
    flag: "🇺🇸",
    tagline: "The World's Top Research Destination",
    bg: "from-indigo-700 to-indigo-900",
    description:
      "The USA hosts the largest number of international students worldwide, offering exceptional research facilities, diverse universities from Ivy League to state schools, and the world's largest economy for career opportunities after graduation.",
    universities: "4,000+",
    avgTuition: "USD 20,000 – 55,000/year",
    postStudyWork: "1 year OPT (STEM: 3 years)",
    avgLivingCost: "USD 15,000 – 25,000/year",
    highlights: [
      "OPT Extension for STEM graduates (3 years)",
      "Top research facilities globally",
      "Harvard, MIT, Stanford, Caltech",
      "Merit scholarships widely available",
      "Diverse campus experience",
      "H-1B visa pathway for employment",
    ],
    topUniversities: ["MIT", "Harvard University", "Stanford University", "Caltech", "University of Chicago"],
    popularCourses: ["Computer Science", "Business (MBA)", "Engineering", "Medicine", "Data Science"],
    intakes: ["August/September (Main)", "January"],
  },
  {
    name: "Germany",
    flag: "🇩🇪",
    tagline: "Free Education, World-Class Engineering",
    bg: "from-slate-700 to-slate-900",
    description:
      "Germany stands out as a study destination primarily because most public universities charge no tuition fees — even for international students. With a strong focus on engineering, technology, and research, Germany is ideal for STEM students on a budget.",
    universities: "400+",
    avgTuition: "Free – EUR 5,000/year (Public)",
    postStudyWork: "18 months (Job Seeker Visa)",
    avgLivingCost: "EUR 10,000 – 15,000/year",
    highlights: [
      "Tuition-free public university education",
      "18-month Job Seeker Visa after graduation",
      "Strong engineering & tech ecosystem",
      "Gateway to the EU job market",
      "B1 German or English-taught programs",
      "High quality of life at low cost",
    ],
    topUniversities: ["TU Munich", "LMU Munich", "Heidelberg University", "HU Berlin", "RWTH Aachen"],
    popularCourses: ["Engineering", "Computer Science", "Natural Sciences", "Business", "Medicine"],
    intakes: ["October (Main)", "April"],
  },
];

export default function DestinationsPage() {
  return (
    <>
      {/* Hero */}
      <section className="hero-gradient pt-32 pb-20 relative">
        <div className="max-w-7xl mx-auto px-4 text-center text-white">
          <Globe className="w-16 h-16 text-amber-400 mx-auto mb-4" />
          <h1 className="text-4xl md:text-5xl font-bold mb-5">
            Study <span className="text-amber-400">Destinations</span>
          </h1>
          <p className="text-blue-100 text-lg max-w-3xl mx-auto leading-relaxed">
            Explore the world&apos;s best countries for international education. Compare tuition costs,
            visa requirements, work rights, and top universities to find your perfect destination.
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 40L1440 40L1440 20C1200 40 960 0 720 15C480 30 240 5 0 20L0 40Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* Quick Compare */}
      <section className="py-12 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {destinations.map((d) => (
              <a
                key={d.name}
                href={`#${d.name.toLowerCase().replace(" ", "-")}`}
                className={`bg-gradient-to-br ${d.bg} text-white rounded-2xl p-5 text-center card-hover block`}
              >
                <div className="text-3xl mb-2">{d.flag}</div>
                <p className="font-bold text-sm">{d.name}</p>
                <p className="text-white/70 text-xs mt-1">{d.universities} Universities</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Destination Cards */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 space-y-16">
          {destinations.map((d) => (
            <div
              key={d.name}
              id={d.name.toLowerCase().replace(" ", "-")}
              className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden"
            >
              {/* Header */}
              <div className={`bg-gradient-to-r ${d.bg} p-10 text-white`}>
                <div className="flex flex-wrap items-start justify-between gap-6">
                  <div>
                    <div className="text-5xl mb-3">{d.flag}</div>
                    <h2 className="text-3xl font-bold mb-1">{d.name}</h2>
                    <p className="text-white/80 text-sm">{d.tagline}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { icon: GraduationCap, label: "Universities", value: d.universities },
                      { icon: DollarSign, label: "Avg Tuition", value: d.avgTuition },
                      { icon: Briefcase, label: "Post-Study Work", value: d.postStudyWork },
                      { icon: DollarSign, label: "Living Cost", value: d.avgLivingCost },
                    ].map((stat) => (
                      <div key={stat.label} className="bg-white/10 rounded-xl p-3 min-w-[120px]">
                        <stat.icon className="w-4 h-4 mb-1 text-white/80" />
                        <p className="text-white/70 text-xs">{stat.label}</p>
                        <p className="text-white text-xs font-bold mt-0.5">{stat.value}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Body */}
              <div className="p-10">
                <div className="grid lg:grid-cols-3 gap-10">
                  <div className="lg:col-span-2">
                    <p className="text-slate-600 leading-relaxed mb-6">{d.description}</p>
                    <h3 className="font-bold text-slate-800 mb-4">Key Highlights</h3>
                    <div className="grid sm:grid-cols-2 gap-2">
                      {d.highlights.map((h) => (
                        <div key={h} className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                          <span className="text-slate-700 text-sm">{h}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-6">
                    <div>
                      <h4 className="font-bold text-slate-800 mb-3 text-sm">Top Universities</h4>
                      <ul className="space-y-2">
                        {d.topUniversities.map((u) => (
                          <li key={u} className="text-slate-600 text-sm flex items-center gap-2">
                            <div className="w-1.5 h-1.5 bg-blue-500 rounded-full flex-shrink-0" />
                            {u}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800 mb-3 text-sm">Popular Courses</h4>
                      <div className="flex flex-wrap gap-2">
                        {d.popularCourses.map((c) => (
                          <span key={c} className="text-xs bg-blue-50 text-blue-700 px-2.5 py-1 rounded-full font-medium">
                            {c}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800 mb-3 text-sm">Intakes</h4>
                      <div className="flex flex-wrap gap-2">
                        {d.intakes.map((intake) => (
                          <span key={intake} className="text-xs bg-green-50 text-green-700 px-2.5 py-1 rounded-full font-medium">
                            {intake}
                          </span>
                        ))}
                      </div>
                    </div>
                    <Link
                      href="/contact"
                      className="block w-full bg-blue-700 hover:bg-blue-800 text-white text-center py-3 rounded-xl font-semibold text-sm transition-colors"
                    >
                      Apply for {d.name} <ArrowRight className="w-4 h-4 inline ml-1" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-blue-700">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-5">
            Not Sure Which Country Is Right for You?
          </h2>
          <p className="text-blue-100 text-lg mb-8">
            Our expert counselors will analyze your profile, budget, and career goals to recommend the best destination.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-white px-8 py-4 rounded-xl font-bold transition-all hover:scale-105"
          >
            Get Free Destination Advice <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </>
  );
}
