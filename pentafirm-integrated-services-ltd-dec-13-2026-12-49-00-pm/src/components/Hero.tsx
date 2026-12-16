import { ArrowRight } from 'lucide-react';
import { COMPANY_INFO, HERO_IMAGE } from '../data/companyData';
import { ResilientImage } from './ResilientImage';

interface HeroProps {
  onRequestQuote: () => void;
}

const PROOF_ITEMS = [
  {
    label: 'Corporate Registration',
    value: COMPANY_INFO.rcNumber,
    detail: 'CAC Registered & Statutory Compliant',
  },
  {
    label: 'Active Regions',
    value: 'Enugu · Anambra · Delta',
    detail: 'South-East & South-South Corridor',
  },
  {
    label: 'Integrated Scope',
    value: 'Design to Handover',
    detail: 'Buildings, Civil Works & Consultancy',
  },
  {
    label: 'Operating Schedule',
    value: 'Mon – Sat, 9am – 6pm',
    detail: 'Nsukka Headquarters, Enugu State',
  },
];

export function Hero({ onRequestQuote }: HeroProps) {
  return (
    <section id="top" className="bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16">
        {/* 2-Column Balanced Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Narrative Column */}
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs font-medium text-slate-500 tracking-wide mb-4">
                <span>{COMPANY_INFO.legalName}</span>
                <span aria-hidden="true" className="mx-2 text-slate-300">
                  ·
                </span>
                <span className="font-mono tabular-nums text-slate-700">
                  {COMPANY_INFO.rcNumber}
                </span>
              </p>

              <h1 className="font-display text-[clamp(2.25rem,4vw,3.75rem)] font-bold tracking-tight leading-[1.08] text-slate-900 text-balance mb-6">
                {COMPANY_INFO.tagline}.
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl mb-8">
                At Pentafirm, we believe every Nigerian deserves a building they can trust. No shortcuts. No abandoned projects. Just quality construction, delivered with integrity across Enugu, Anambra, Delta, and beyond.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onRequestQuote}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 focus-visible:ring-offset-2"
                >
                  <span>Request Project Quote</span>
                  <ArrowRight className="w-4 h-4 text-amber-400" aria-hidden="true" />
                </button>

                <a
                  href="#services"
                  className="inline-flex items-center px-4 py-3 text-sm font-semibold text-slate-700 hover:text-slate-900 underline underline-offset-4 decoration-slate-300 hover:decoration-amber-600 transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  Explore Capabilities
                </a>
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-slate-200 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-500">
              <span>Head Office: {COMPANY_INFO.shortAddress}</span>
              <span aria-hidden="true" className="text-slate-300 hidden sm:inline">
                /
              </span>
              <span className="font-mono tabular-nums text-slate-700">
                Direct: {COMPANY_INFO.phoneDisplay}
              </span>
            </div>
          </div>

          {/* Right Media Column */}
          <div className="lg:col-span-6">
            <div className="relative w-full h-72 sm:h-96 lg:h-full min-h-[340px] rounded-lg overflow-hidden bg-slate-900 border border-slate-200">
              <ResilientImage
                src={HERO_IMAGE}
                alt="Multi-story commercial building construction with structural steel frame and tower crane at golden hour"
                fallbackLabel="Pentafirm Commercial & Civil Engineering Execution"
                className="w-full h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/25 to-transparent"
              />
              <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6 text-white">
                <p className="text-xs font-medium text-amber-400 mb-1">
                  Structural &amp; Civil Execution
                </p>
                <p className="text-sm sm:text-base font-medium text-slate-100 max-w-md leading-snug">
                  Reinforced concrete structures, urban roads, storm drainage, and turnkey engineering delivery.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Credibility Strip Below Hero Split */}
        <div className="mt-10 pt-8 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROOF_ITEMS.map((item) => (
            <div key={item.label} className="space-y-1">
              <p className="text-xs font-medium text-slate-500">{item.label}</p>
              <p className="font-display text-base font-bold text-slate-900 tabular-nums">
                {item.value}
              </p>
              <p className="text-xs text-slate-600">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
