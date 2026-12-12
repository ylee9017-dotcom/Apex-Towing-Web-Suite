import React, { useState } from 'react';
import { BookOpen, Clock, User, ArrowRight, ChevronRight } from 'lucide-react';
import { BLOG_POSTS, BlogPost } from '../data/blog';
import { SEOHead } from '../components/layout/SEOHead';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { TrustStrip } from '../components/ui/TrustStrip';
import { Link } from '../context/NavigationContext';

export function BlogHubPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Roadside Safety', 'Battery Care', 'Towing Guides', 'Commercial Fleets'];

  const filteredPosts = selectedCategory === 'All'
    ? BLOG_POSTS
    : BLOG_POSTS.filter((p) => p.category === selectedCategory);

  return (
    <>
      <SEOHead
        title="Towing Tips & Roadside Safety Knowledge Base | Austin, TX"
        description="Expert advice from Austin towing and incident recovery specialists: highway breakdown safety, car battery care in Texas heat, and flatbed transport guides."
        canonicalPath="/blog"
      />

      <div className="bg-[#0D0F12] border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Breadcrumbs items={[{ label: 'Towing Tips & Blog' }]} />
        </div>
      </div>

      {/* Hero Header */}
      <section className="py-16 bg-[#0D0F12] border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl space-y-4">
            <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider">
              <BookOpen className="w-4 h-4" />
              <span>Incident Management Knowledge Base</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-display font-black text-white tracking-tight uppercase leading-none">
              Towing Tips & Driver Safety Guides
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Written directly by TDLR-certified recovery specialists and master wreckmasters. Actionable advice on surviving highway breakdowns, preventing summer battery failure, and understanding towing laws.
            </p>
          </div>
        </div>
      </section>

      <TrustStrip />

      {/* Category Filter and Post Grid */}
      <section className="py-20 bg-[#12151B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2 mb-10 pb-4 border-b border-neutral-800">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 text-xs font-semibold rounded transition-colors ${
                  selectedCategory === cat
                    ? 'bg-amber-400 text-black font-bold shadow-sm'
                    : 'bg-[#15181E] border border-neutral-800 text-slate-400 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Articles Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post) => (
              <article
                key={post.slug}
                className="bg-[#15181E] border border-neutral-800 rounded-lg overflow-hidden flex flex-col justify-between hover:border-neutral-700 transition-colors group"
              >
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden bg-neutral-900">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#15181E] via-transparent to-transparent" />
                  </div>

                  <div className="p-6">
                    {/* Metadata Discipline: Clean unboxed text with typographic separators */}
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-slate-400 mb-3">
                      <span className="text-amber-400 font-bold uppercase tracking-wider">{post.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{post.publishedDate}</span>
                      <span aria-hidden="true">·</span>
                      <span>{post.readTime}</span>
                    </div>

                    <h2 className="text-xl font-display font-bold text-white mb-3 group-hover:text-amber-400 transition-colors leading-snug">
                      <Link href={`/blog/${post.slug}`}>
                        {post.title}
                      </Link>
                    </h2>

                    <p className="text-xs text-slate-400 leading-relaxed">
                      {post.summary}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-0 border-t border-neutral-800/80 mt-4 flex items-center justify-between">
                  <div className="text-xs text-slate-400 font-medium">
                    By {post.author}
                  </div>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="text-xs font-bold text-amber-400 hover:underline flex items-center gap-1"
                  >
                    <span>Read Guide</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
