import { ArrowRight } from 'lucide-react';

interface StorySectionProps {
  onRequestQuote: () => void;
}

const CORE_PROMISES = [
  {
    number: '01',
    title: 'Quality Materials',
    detail: 'Verified cement grades, tested reinforcement steel, and zero silent material shortcuts.',
  },
  {
    number: '02',
    title: 'Honest Pricing',
    detail: 'Clear itemized Bills of Quantities and transparent milestone billing from day one.',
  },
  {
    number: '03',
    title: 'Finished On Time',
    detail: 'Accountable site supervision that sees every residential and civil build to handover.',
  },
];

export function StorySection({ onRequestQuote }: StorySectionProps) {
  return (
    <section id="story" className="bg-slate-900 text-slate-100 py-16 lg:py-24 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Mission & Defining Statement */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-semibold text-amber-400 tracking-wide mb-2">
                Our Story &amp; Purpose
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
                To build with quality, integrity, and trust.
              </h2>
            </div>

            <div className="bg-slate-950/70 border border-slate-800 rounded-lg p-6">
              <p className="text-base sm:text-lg font-medium text-slate-100 leading-relaxed">
                &ldquo;For us, every building is not just a project. It is someone&apos;s dream, and we refuse to play with people&apos;s dreams.&rdquo;
              </p>
              <p className="text-xs text-amber-400 font-medium mt-3">
                The Pentafirm Founding Standard · Nsukka, Enugu State
              </p>
            </div>

            <div>
              <button
                type="button"
                onClick={onRequestQuote}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
              >
                <span>Build With Us</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right Column: Full Narrative + Three Promises */}
          <div className="lg:col-span-7">
            <div className="space-y-5 text-base text-slate-300 leading-relaxed max-w-2xl">
              <p>
                Pentafirm Integrated Services Ltd was born from a simple frustration we saw across Nigeria — too many buildings collapsing from poor workmanship, too many contractors disappearing with clients&apos; hard-earned funds, and too many promising projects abandoned halfway.
              </p>
              <p>
                We set out to change that story, starting from Nsukka, Enugu State, and expanding across Anambra, Delta, and neighbouring states. What drives us is not just cement, steel, and blocks. It is the family who saves for years to build their first home. It is the business owner who needs a dependable shop or commercial plaza to support their family. It is the community that needs durable roads and proper storm drainage to live better.
              </p>
              <p className="text-slate-100 font-medium">
                When we build for you, we build like we are building for ourselves. That is why we commit to verified materials, honest pricing, transparent progress reporting, and finishing on schedule.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 mt-8 border-t border-slate-800">
              {CORE_PROMISES.map((promise) => (
                <div key={promise.number} className="space-y-1.5">
                  <span className="font-mono text-xs font-semibold text-amber-400 tabular-nums">
                    {promise.number}
                  </span>
                  <h3 className="font-display text-base font-bold text-white">
                    {promise.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                    {promise.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
