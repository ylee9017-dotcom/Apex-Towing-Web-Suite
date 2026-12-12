import React from 'react';
import { Clock, User, ShieldCheck, AlertTriangle, Phone, ArrowLeft, Share2, CheckCircle2 } from 'lucide-react';
import { COMPANY } from '../data/company';
import { getBlogPostBySlug, BLOG_POSTS } from '../data/blog';
import { SEOHead } from '../components/layout/SEOHead';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { TrustStrip } from '../components/ui/TrustStrip';
import { Link, useNavigation } from '../context/NavigationContext';

export function BlogPostPage({ slug = 'highway-breakdown-safety' }: { slug?: string }) {
  const post = getBlogPostBySlug(slug) || BLOG_POSTS[0];
  const { openDispatchModal, openSafetyModal } = useNavigation();

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": post.title,
    "description": post.summary,
    "image": post.image,
    "datePublished": "2026-11-18",
    "author": {
      "@type": "Person",
      "name": post.author,
      "jobTitle": post.authorRole
    },
    "publisher": {
      "@type": "Organization",
      "name": COMPANY.name,
      "logo": {
        "@type": "ImageObject",
        "url": COMPANY.images.heroNightFlatbed
      }
    }
  };

  return (
    <>
      <SEOHead
        title={`${post.title} | Apex Pro Towing`}
        description={post.summary}
        canonicalPath={`/blog/${post.slug}`}
        customSchema={articleSchema}
      />

      <div className="bg-[#0D0F12] border-b border-neutral-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <Breadcrumbs
            items={[
              { label: 'Blog & Tips', href: '/blog' },
              { label: post.title.slice(0, 36) + '...' }
            ]}
          />
        </div>
      </div>

      <article className="py-12 lg:py-20 bg-[#0D0F12]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          {/* Post Header */}
          <div className="space-y-4 mb-8">
            <div className="flex items-center gap-2 text-xs text-amber-400 font-bold uppercase tracking-wider">
              <span>{post.category}</span>
              <span aria-hidden="true" className="text-neutral-600">·</span>
              <span className="text-slate-400 font-normal">{post.readTime}</span>
              <span aria-hidden="true" className="text-neutral-600">·</span>
              <span className="text-slate-400 font-normal">Published {post.publishedDate}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black text-white tracking-tight uppercase leading-[1.05]">
              {post.title}
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
              {post.summary}
            </p>

            {/* Author Byline */}
            <div className="flex items-center gap-3 pt-4 border-t border-neutral-800 text-xs">
              <div className="w-10 h-10 rounded-full bg-amber-400 text-black font-display font-black text-lg flex items-center justify-center">
                D
              </div>
              <div>
                <div className="font-bold text-white text-sm">{post.author}</div>
                <div className="text-slate-400 text-[11px]">{post.authorRole}</div>
              </div>
            </div>
          </div>

          {/* Featured Image */}
          <div className="relative rounded-lg overflow-hidden border border-neutral-800 mb-12 aspect-[16/9] shadow-2xl">
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Urgent Action Callout */}
          <div className="bg-red-950/40 border border-red-500/40 rounded-lg p-5 mb-10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="space-y-1">
              <strong className="text-red-200 font-bold text-sm block flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-red-400 shrink-0" />
                <span>Stranded on an active highway shoulder right now?</span>
              </strong>
              <p className="text-xs text-slate-300">
                Do not wait. Dial our 24/7 Austin emergency dispatch line immediately for an 18-minute rescue.
              </p>
            </div>
            <a
              href={`tel:${COMPANY.phoneRaw}`}
              className="py-2.5 px-5 bg-red-600 hover:bg-red-500 text-white font-bold font-display text-base tracking-wider rounded uppercase shrink-0"
            >
              Call (512) 890-8690
            </a>
          </div>

          {/* Post Body (Structured HTML / Typography) */}
          <div className="prose prose-invert max-w-none text-slate-300 text-sm sm:text-base leading-relaxed space-y-6">
            <div className="space-y-4">
              <h2 className="text-2xl font-display font-bold text-white uppercase tracking-wide border-b border-neutral-800 pb-2">
                1. The First 60 Seconds: Getting Off the Active Highway Lanes
              </h2>
              <p>
                A sudden engine shudder, a loud bang from a shredded tire, or a flashing red temperature warning on Interstate 35 or MoPac Expressway will trigger an immediate adrenaline rush. How you react in the first ten seconds directly determines your safety.
              </p>
              <ul className="space-y-2 list-disc list-inside text-slate-300 text-sm">
                <li><strong className="text-white">Do Not Slam on Your Brakes:</strong> Abruptly decelerating in 70 mph traffic invites severe rear-end pileups. Maintain gentle control of your steering wheel, take your foot off the accelerator, and activate your right hazard blinker.</li>
                <li><strong className="text-white">Coast Toward the Right Shoulder:</strong> In virtually all highway engineering, the right shoulder offers significantly more runoff space than the center median wall. If traffic permits, work your way smoothly across lanes toward the nearest shoulder or off-ramp. If an exit ramp is within 500 feet, coasting down the ramp onto a surface street or gas station parking lot is infinitely safer than lingering on the freeway.</li>
                <li><strong className="text-white">Park as Far Right as Physically Possible:</strong> Pull your tires onto the far right edge of the paved shoulder—even onto the grassy shoulder if the ground is level. Every additional foot between your driver&apos;s door and the highway lane dramatically reduces collision risks from passing commercial 18-wheelers.</li>
                <li><strong className="text-white">Turn Wheels Away from Traffic:</strong> Turn your steering wheel sharply to the right. If another vehicle strikes your car from behind, this prevents your vehicle from being shoved forward into oncoming active traffic lanes.</li>
              </ul>
            </div>

            <div className="space-y-4 pt-6">
              <h2 className="text-2xl font-display font-bold text-white uppercase tracking-wide border-b border-neutral-800 pb-2">
                2. Critical Vehicle Preparation: Hazard Visibility
              </h2>
              <p>
                Approaching drivers need visual cues from several hundred yards away to recognize that your vehicle is stationary on the shoulder.
              </p>
              <ul className="space-y-2 list-disc list-inside text-slate-300 text-sm">
                <li><strong className="text-white">Engage Emergency Hazard Flashers:</strong> Turn on your 4-way hazard flashers immediately. Keep them on until our recovery truck arrives.</li>
                <li><strong className="text-white">Engage Parking Emergency Brake:</strong> Ensure the car is in Park and firmly set the handbrake to prevent dangerous rollaways.</li>
                <li><strong className="text-white">Leave Running Lights On at Dusk/Night:</strong> If battery power remains, keep your tail lights and cabin dome lights on so distracted motorists can spot your silhouette.</li>
              </ul>
            </div>

            <div className="space-y-4 pt-6">
              <h2 className="text-2xl font-display font-bold text-white uppercase tracking-wide border-b border-neutral-800 pb-2">
                3. Should You Stay Inside or Get Out?
              </h2>
              <p>
                Many drivers mistakenly believe they should stand outside their car or lean against the trunk while waiting for roadside assistance. <strong className="text-amber-400">This is one of the deadliest mistakes motorists make.</strong>
              </p>
              <p>
                Secondary collisions on highway shoulders kill hundreds of pedestrians and stranded drivers every year across America.
              </p>
              <div className="bg-[#15181E] border border-neutral-800 p-5 rounded space-y-2 text-xs">
                <div className="text-amber-400 font-bold uppercase tracking-wider">The Safe Protocol:</div>
                <p>
                  • If you have a solid concrete retaining wall or elevated grassy hill with a guardrail: Carefully slide over and exit through the passenger door away from traffic. Step behind the guardrail and stand at least 30 feet downstream from your car.
                </p>
                <p>
                  • If you are on a narrow shoulder with no barrier: <strong className="text-white">Stay inside your car with your seatbelt buckled.</strong> Modern vehicles are engineered with crumple zones, side curtain airbags, and steel intrusion beams. Standing unprotected outside exposes your body directly to high-speed vehicles.
                </p>
                <p>
                  • <strong className="text-red-400">Never change a driver-side tire alone on an active interstate.</strong> Passing semi-trucks generate air vortices that can knock you off balance. Call a professional tow truck with high-intensity LED light bars to establish a physical buffer.
                </p>
              </div>
            </div>

            <div className="space-y-4 pt-6">
              <h2 className="text-2xl font-display font-bold text-white uppercase tracking-wide border-b border-neutral-800 pb-2">
                4. Texas &quot;Move Over or Slow Down&quot; Law
              </h2>
              <p>
                In Texas, Transportation Code § 545.157 requires drivers approaching stationary tow trucks, TxDOT vehicles, and police cruisers with flashing emergency lights to:
              </p>
              <ul className="space-y-1 list-disc list-inside text-slate-300 text-sm">
                <li>Vacate the lane closest to the emergency vehicle on multi-lane highways, OR</li>
                <li>Slow down to a speed that is 20 mph below the posted speed limit.</li>
              </ul>
              <p>
                When our Apex Pro flatbed arrives, our certified operator will park our heavy commercial vehicle at a 45-degree angle behind your car to create a protective shadow zone before stepping onto the roadway.
              </p>
            </div>
          </div>

          {/* Bottom Conversion Box */}
          <div className="mt-16 p-8 bg-[#15181E] border border-neutral-800 rounded-xl text-center space-y-4">
            <h3 className="text-2xl font-display font-black text-white uppercase">
              Need Emergency Roadside Dispatch in Austin?
            </h3>
            <p className="text-slate-400 text-xs sm:text-sm max-w-md mx-auto">
              Our 34 recovery trucks are staged throughout Travis, Williamson, and Hays counties right now.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <a
                href={`tel:${COMPANY.phoneRaw}`}
                className="py-3 px-6 bg-red-600 hover:bg-red-500 text-white rounded font-display font-bold text-lg uppercase flex items-center gap-2"
              >
                <Phone className="w-4 h-4" />
                <span>Call (512) 890-8690</span>
              </a>
              <button
                onClick={() => openDispatchModal()}
                className="py-3 px-6 bg-amber-400 hover:bg-amber-300 text-black rounded font-display font-bold text-sm uppercase tracking-wider"
              >
                Request Online Help
              </button>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
