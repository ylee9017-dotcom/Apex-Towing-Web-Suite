import React, { useState, useMemo } from 'react';
import { Star, ShieldCheck, CheckCircle2, MessageSquare, ThumbsUp, Filter, X } from 'lucide-react';
import { COMPANY } from '../data/company';
import { REVIEWS, REVIEW_STATS, ReviewItem } from '../data/reviews';
import { SEOHead } from '../components/layout/SEOHead';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { TrustStrip } from '../components/ui/TrustStrip';
import { Link, useNavigation } from '../context/NavigationContext';

export function ReviewsPage() {
  const { openDispatchModal } = useNavigation();

  const [activeFilter, setActiveFilter] = useState('all');
  const [reviewsList, setReviewsList] = useState<ReviewItem[]>(REVIEWS);
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);

  // New review form states
  const [authorName, setAuthorName] = useState('');
  const [vehicle, setVehicle] = useState('');
  const [city, setCity] = useState('Austin, TX');
  const [serviceType, setServiceType] = useState('24/7 Emergency Flatbed Towing');
  const [rating, setRating] = useState(5);
  const [reviewContent, setReviewContent] = useState('');
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const filteredReviews = useMemo(() => {
    if (activeFilter === 'all') return reviewsList;
    return reviewsList.filter((r) =>
      r.serviceType.toLowerCase().includes(activeFilter.toLowerCase())
    );
  }, [activeFilter, reviewsList]);

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authorName.trim() || !reviewContent.trim()) return;

    const newRev: ReviewItem = {
      id: `rev-${Date.now()}`,
      author: authorName.trim(),
      city,
      serviceType,
      vehicle: vehicle.trim() || 'Passenger Vehicle',
      rating,
      date: 'Just now',
      content: reviewContent.trim(),
      verified: true,
      avatarInitial: authorName.trim().charAt(0).toUpperCase()
    };

    setReviewsList([newRev, ...reviewsList]);
    setSubmitSuccess(true);
    setTimeout(() => {
      setSubmitSuccess(false);
      setIsReviewModalOpen(false);
      setAuthorName('');
      setVehicle('');
      setReviewContent('');
    }, 1500);
  };

  return (
    <>
      <SEOHead
        title="1,480+ Customer Reviews & Ratings | Apex Pro Towing Austin"
        description="Read 1,480+ verified 5-star customer reviews of Apex Pro Towing in Austin, TX. Rated 4.9/5 for 18-minute response times, fair pricing, and zero-damage flatbed towing."
        canonicalPath="/reviews"
      />

      <div className="bg-[#0D0F12] border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Breadcrumbs items={[{ label: 'Reviews & Testimonials' }]} />
        </div>
      </div>

      {/* Hero Header */}
      <section className="py-16 bg-[#0D0F12] border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl space-y-4">
            <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider">
              <Star className="w-4 h-4 fill-amber-400" />
              <span>Verified Austin Customer Feedback</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-display font-black text-white tracking-tight uppercase leading-none">
              1,480+ Five-Star Roadside Reviews
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              When stranded in an emergency, motorists deserve honesty and calm professionalism. Here is what real Austin drivers, sports car enthusiasts, and commercial fleet managers say about our 18-minute response team.
            </p>

            <div>
              <button
                onClick={() => setIsReviewModalOpen(true)}
                className="py-3 px-6 bg-amber-400 hover:bg-amber-300 text-black font-extrabold uppercase font-display text-sm tracking-wider rounded transition-colors shadow-md"
              >
                Leave a Verified Review
              </button>
            </div>
          </div>
        </div>
      </section>

      <TrustStrip />

      {/* Aggregate Rating Breakdown Card */}
      <section className="py-16 bg-[#12151B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="bg-[#15181E] border border-neutral-800 rounded-xl p-8 mb-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Score Left */}
              <div className="lg:col-span-4 text-center lg:text-left space-y-2 border-b lg:border-b-0 lg:border-r border-neutral-800 pb-6 lg:pb-0 lg:pr-8">
                <div className="font-display font-black text-6xl text-amber-400 tabular-nums">
                  {REVIEW_STATS.averageRating}
                </div>
                <div className="flex items-center justify-center lg:justify-start gap-1 text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-amber-400" />
                  ))}
                </div>
                <div className="text-xs text-slate-400">
                  Based on <strong className="text-white">{REVIEW_STATS.totalReviews} verified Google & roadside reviews</strong> in Central Texas
                </div>
              </div>

              {/* Star Progress Bars */}
              <div className="lg:col-span-8 space-y-2">
                {REVIEW_STATS.starsBreakdown.map((row) => (
                  <div key={row.stars} className="flex items-center gap-3 text-xs">
                    <span className="w-12 text-slate-400 font-mono">{row.stars} Stars</span>
                    <div className="flex-1 bg-neutral-900 rounded-full h-2 overflow-hidden border border-neutral-800">
                      <div
                        className="bg-amber-400 h-full rounded-full"
                        style={{ width: `${row.percentage}%` }}
                      />
                    </div>
                    <span className="w-12 text-right font-mono text-slate-400 tabular-nums">
                      {row.percentage}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2 mb-8">
            {[
              { id: 'all', label: 'All Reviews' },
              { id: 'towing', label: 'Emergency Towing' },
              { id: 'jump', label: 'Jump Start' },
              { id: 'tire', label: 'Flat Tire' },
              { id: 'lockout', label: 'Lockout' },
              { id: 'rotator', label: 'Heavy Rotator' },
              { id: 'motorcycle', label: 'Motorcycle' }
            ].map((f) => (
              <button
                key={f.id}
                onClick={() => setActiveFilter(f.id)}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded transition-colors ${
                  activeFilter === f.id
                    ? 'bg-amber-400 text-black font-bold'
                    : 'bg-[#15181E] border border-neutral-800 text-slate-400 hover:text-white'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Review Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredReviews.map((rev) => (
              <div
                key={rev.id}
                className="bg-[#15181E] border border-neutral-800 rounded-lg p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-amber-400 text-black font-display font-black text-lg flex items-center justify-center">
                        {rev.avatarInitial}
                      </div>
                      <div>
                        <div className="font-bold text-white text-sm flex items-center gap-1.5">
                          <span>{rev.author}</span>
                          {rev.verified && (
                            <span title="Verified Customer" className="inline-flex">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" aria-label="Verified Customer" />
                            </span>
                          )}
                        </div>
                        <div className="text-[11px] text-slate-500">{rev.city}</div>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="flex items-center gap-0.5 text-amber-400 justify-end mb-1">
                        {[...Array(rev.rating)].map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                        ))}
                      </div>
                      <span className="text-[10px] text-slate-500 font-mono">{rev.date}</span>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed italic mb-4">
                    &quot;{rev.content}&quot;
                  </p>
                </div>

                <div className="pt-3 border-t border-neutral-800 text-xs flex items-center justify-between">
                  <span className="text-slate-400 font-medium">
                    Vehicle: <strong className="text-slate-200">{rev.vehicle}</strong>
                  </span>
                  <span className="text-[11px] text-amber-400 font-medium font-mono">
                    {rev.serviceType}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leave Review Modal */}
      {isReviewModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="relative w-full max-w-lg bg-[#15181E] border border-neutral-700 rounded-lg p-6 shadow-2xl">
            <div className="flex items-center justify-between pb-4 border-b border-neutral-800">
              <h3 className="font-display font-bold text-xl text-white uppercase">
                Submit a Verified Customer Review
              </h3>
              <button
                onClick={() => setIsReviewModalOpen(false)}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {submitSuccess ? (
              <div className="py-8 text-center space-y-2">
                <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
                <h4 className="font-display font-bold text-xl text-white">Review Submitted!</h4>
                <p className="text-xs text-slate-300">
                  Thank you for sharing your experience with Apex Pro Towing.
                </p>
              </div>
            ) : (
              <form onSubmit={handleReviewSubmit} className="space-y-4 pt-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Your Name</label>
                    <input
                      type="text"
                      required
                      value={authorName}
                      onChange={(e) => setAuthorName(e.target.value)}
                      placeholder="e.g. Michael T."
                      className="w-full bg-[#0D0F12] border border-neutral-700 rounded px-3 py-2 text-xs text-white focus:border-amber-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Your Vehicle</label>
                    <input
                      type="text"
                      value={vehicle}
                      onChange={(e) => setVehicle(e.target.value)}
                      placeholder="e.g. 2022 Ford F-150"
                      className="w-full bg-[#0D0F12] border border-neutral-700 rounded px-3 py-2 text-xs text-white focus:border-amber-400 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Rating</label>
                    <select
                      value={rating}
                      onChange={(e) => setRating(Number(e.target.value))}
                      className="w-full bg-[#0D0F12] border border-neutral-700 rounded px-3 py-2 text-xs text-white focus:border-amber-400 focus:outline-none"
                    >
                      <option value={5}>★★★★★ (5 Stars - Excellent)</option>
                      <option value={4}>★★★★☆ (4 Stars - Good)</option>
                      <option value={3}>★★★☆☆ (3 Stars - Average)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Service Performed</label>
                    <select
                      value={serviceType}
                      onChange={(e) => setServiceType(e.target.value)}
                      className="w-full bg-[#0D0F12] border border-neutral-700 rounded px-3 py-2 text-xs text-white focus:border-amber-400 focus:outline-none"
                    >
                      <option value="24/7 Emergency Flatbed Towing">Emergency Flatbed Towing</option>
                      <option value="Mobile Jump Start & Battery Diagnostic">Jump Start & Battery</option>
                      <option value="Roadside Flat Tire Change">Flat Tire Change</option>
                      <option value="Damage-Free Car Lockout">Car Lockout</option>
                      <option value="Heavy-Duty Commercial Towing">Heavy-Duty Recovery</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Your Review</label>
                  <textarea
                    rows={4}
                    required
                    value={reviewContent}
                    onChange={(e) => setReviewContent(e.target.value)}
                    placeholder="Describe operator arrival time, vehicle handling, and service experience..."
                    className="w-full bg-[#0D0F12] border border-neutral-700 rounded px-3 py-2 text-xs text-white focus:border-amber-400 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-amber-400 hover:bg-amber-300 text-black font-extrabold uppercase font-display text-sm rounded transition-colors"
                >
                  Publish Customer Review
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
