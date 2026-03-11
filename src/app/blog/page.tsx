import type { Metadata } from "next";
import Link from "next/link";
import { Calendar, Clock, ArrowRight, Tag, User, BookOpen, Search } from "lucide-react";

export const metadata: Metadata = {
  title: "Blog & Resources | ELITE Education",
  description:
    "Study abroad guides, visa tips, scholarship news, IELTS/PTE preparation advice, and university reviews from ELITE Education experts.",
};

const categories = ["All", "Visa Guide", "Scholarships", "Test Prep", "Destination Guide", "Admission Tips"];

const posts = [
  {
    id: 1,
    title: "Complete Guide to Canadian Student Visa (Study Permit) 2024",
    excerpt: "Everything you need to know about applying for a Canadian Study Permit – required documents, processing times, biometrics, and common reasons for refusal and how to avoid them.",
    category: "Visa Guide",
    author: "Anita Verma",
    date: "Dec 15, 2024",
    readTime: "8 min read",
    tag: "Canada",
    color: "bg-red-500",
    featured: true,
  },
  {
    id: 2,
    title: "Top 10 Scholarships for Indian Students Studying Abroad in 2025",
    excerpt: "A curated list of fully-funded and partial scholarships available for Indian students planning to study in Canada, Australia, UK, USA, and Germany this year.",
    category: "Scholarships",
    author: "Rohit Sharma",
    date: "Dec 10, 2024",
    readTime: "6 min read",
    tag: "Scholarships",
    color: "bg-amber-500",
    featured: true,
  },
  {
    id: 3,
    title: "IELTS vs PTE Academic: Which Should You Choose in 2025?",
    excerpt: "A detailed comparison of IELTS and PTE Academic – exam format, scoring, acceptance rates at top universities, preparation tips, and which is easier to score high on.",
    category: "Test Prep",
    author: "Dr. Kavya Nair",
    date: "Dec 5, 2024",
    readTime: "7 min read",
    tag: "Test Prep",
    color: "bg-blue-500",
    featured: true,
  },
  {
    id: 4,
    title: "Study in Germany for Free: A Step-by-Step Guide for International Students",
    excerpt: "Germany&apos;s public universities charge no tuition fees for most programs. Learn how to apply, what the blocked account requirement is, and how to navigate the student visa process.",
    category: "Destination Guide",
    author: "Meera Iyer",
    date: "Nov 28, 2024",
    readTime: "9 min read",
    tag: "Germany",
    color: "bg-slate-500",
    featured: false,
  },
  {
    id: 5,
    title: "How to Write a Winning Statement of Purpose (SOP) for University Admissions",
    excerpt: "Your SOP can make or break your application. This comprehensive guide walks you through structure, content, tone, common mistakes to avoid, and review strategies used by admission officers.",
    category: "Admission Tips",
    author: "Priya Bhatia",
    date: "Nov 20, 2024",
    readTime: "10 min read",
    tag: "Admission Tips",
    color: "bg-purple-500",
    featured: false,
  },
  {
    id: 6,
    title: "Australia Post-Study Work Visa: Everything International Students Must Know",
    excerpt: "The Temporary Graduate Visa (subclass 485) allows you to work in Australia after your degree. Find out eligibility, duration based on your degree level, and how to apply.",
    category: "Visa Guide",
    author: "Anita Verma",
    date: "Nov 15, 2024",
    readTime: "5 min read",
    tag: "Australia",
    color: "bg-yellow-500",
    featured: false,
  },
  {
    id: 7,
    title: "Cost of Living for Students in the UK: A City-by-City Breakdown",
    excerpt: "London is expensive, but what about Manchester, Edinburgh, or Leeds? We break down the monthly living costs for students across major UK university cities.",
    category: "Destination Guide",
    author: "Rahul Das",
    date: "Nov 8, 2024",
    readTime: "6 min read",
    tag: "United Kingdom",
    color: "bg-blue-700",
    featured: false,
  },
  {
    id: 8,
    title: "IELTS Speaking Practice: 50 Most Common Part 2 Topics and Sample Answers",
    excerpt: "Boost your IELTS Speaking score with our curated list of cue card topics, model answers, vocabulary tips, and expert strategies for scoring band 7 and above.",
    category: "Test Prep",
    author: "Dr. Kavya Nair",
    date: "Oct 30, 2024",
    readTime: "11 min read",
    tag: "Test Prep",
    color: "bg-green-500",
    featured: false,
  },
  {
    id: 9,
    title: "F-1 Student Visa Interview Tips: Questions, Answers, and What Consulates Look For",
    excerpt: "Preparing for your US F-1 student visa interview? Here are the most frequently asked questions, how to answer them confidently, and what documents to carry.",
    category: "Visa Guide",
    author: "Vikram Nanda",
    date: "Oct 22, 2024",
    readTime: "7 min read",
    tag: "USA",
    color: "bg-indigo-500",
    featured: false,
  },
];

const featuredPosts = posts.filter((p) => p.featured);
const recentPosts = posts.filter((p) => !p.featured);

export default function BlogPage() {
  return (
    <>
      {/* Hero */}
      <section className="hero-gradient pt-32 pb-20 relative">
        <div className="max-w-7xl mx-auto px-4 text-center text-white">
          <BookOpen className="w-16 h-16 text-amber-400 mx-auto mb-4" />
          <h1 className="text-4xl md:text-5xl font-bold mb-5">
            Study Abroad <span className="text-amber-400">Insights & Guides</span>
          </h1>
          <p className="text-blue-100 text-lg max-w-3xl mx-auto leading-relaxed">
            Expert articles, visa tips, scholarship lists, and destination guides to help you navigate
            your study abroad journey with confidence.
          </p>
          {/* Search Bar */}
          <div className="relative max-w-xl mx-auto mt-8">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5 pointer-events-none" />
            <input
              type="text"
              placeholder="Search articles..."
              className="w-full pl-12 pr-4 py-4 rounded-xl text-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
            />
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 40L1440 40L1440 20C1200 40 960 0 720 15C480 30 240 5 0 20L0 40Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-5 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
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

      {/* Featured Articles */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-blue-600 font-semibold text-sm uppercase tracking-wider mb-3">Editor&apos;s Picks</p>
            <h2 className="section-title text-3xl md:text-4xl font-bold text-slate-800">Featured Articles</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {featuredPosts.map((post) => (
              <article key={post.id} className="card-hover bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100">
                {/* Image Placeholder */}
                <div className={`h-40 ${post.color} flex items-center justify-center blog-image`}>
                  <BookOpen className="w-12 h-12 text-white/70" />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs font-semibold bg-blue-100 text-blue-700 px-2.5 py-1 rounded-full">
                      {post.category}
                    </span>
                    <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">
                      <Tag className="w-2.5 h-2.5 inline mr-0.5" />{post.tag}
                    </span>
                  </div>
                  <h3 className="font-bold text-slate-800 text-base leading-snug mb-3 hover:text-blue-700 cursor-pointer line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed mb-4 line-clamp-3">{post.excerpt}</p>
                  <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <User className="w-3 h-3" /> {post.author}
                    </div>
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <Clock className="w-3 h-3" /> {post.readTime}
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-slate-400 mt-1">
                    <Calendar className="w-3 h-3" /> {post.date}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* All Articles */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-slate-800 mb-8">Latest Articles</h2>
          <div className="space-y-5">
            {recentPosts.map((post) => (
              <article
                key={post.id}
                className="card-hover bg-white rounded-2xl border border-slate-100 shadow-sm p-6 flex flex-col sm:flex-row gap-5"
              >
                <div className={`w-full sm:w-28 h-24 shrink-0 rounded-xl ${post.color} flex items-center justify-center blog-image`}>
                  <BookOpen className="w-8 h-8 text-white/70" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="text-xs font-semibold bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">
                      {post.category}
                    </span>
                    <span className="text-xs bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full">{post.tag}</span>
                  </div>
                  <h3 className="font-bold text-slate-800 text-base mb-1 hover:text-blue-700 cursor-pointer leading-snug">
                    {post.title}
                  </h3>
                  <p className="text-slate-500 text-sm line-clamp-2 mb-3">{post.excerpt}</p>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400">
                    <span className="flex items-center gap-1"><User className="w-3 h-3" /> {post.author}</span>
                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {post.date}</span>
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {post.readTime}</span>
                  </div>
                </div>
                <div className="flex items-center self-start sm:self-center shrink-0">
                  <span className="text-blue-600 hover:text-blue-800 font-semibold text-sm flex items-center gap-1 cursor-pointer transition-colors">
                    Read <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Banner */}
      <section className="py-16 bg-blue-700 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-3">Stay Updated with Study Abroad News</h2>
          <p className="text-blue-200 mb-6 max-w-xl mx-auto text-sm">
            Get the latest visa updates, scholarship alerts, and university news delivered to your inbox every week.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 px-4 py-3 rounded-xl text-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
            />
            <button className="bg-amber-500 hover:bg-amber-600 text-white px-6 py-3 rounded-xl font-semibold text-sm transition-colors whitespace-nowrap">
              Subscribe Free
            </button>
          </div>
          <p className="text-blue-200 text-xs mt-3">No spam. Unsubscribe anytime.</p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-slate-800 mb-3">Have a Question About Studying Abroad?</h2>
          <p className="text-slate-600 mb-6">Our expert counselors are ready to help you plan your perfect study abroad journey.</p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-blue-700 hover:bg-blue-800 text-white px-7 py-3.5 rounded-xl font-semibold transition-colors"
          >
            Get Free Counseling <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
