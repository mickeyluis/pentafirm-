import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { CORE_SERVICES, OTHER_SERVICES, ServiceItem } from '../data/companyData';

interface ServicesSectionProps {
  onSelectServiceForQuote: (serviceTitle: string) => void;
}

export function ServicesSection({ onSelectServiceForQuote }: ServicesSectionProps) {
  const [activeServiceId, setActiveServiceId] = useState<string>(CORE_SERVICES[0].id);

  const activeService: ServiceItem =
    CORE_SERVICES.find((s) => s.id === activeServiceId) || CORE_SERVICES[0];

  return (
    <section id="services" className="bg-white py-16 lg:py-24 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold text-amber-700 tracking-wide mb-2">
            Core Services
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 text-balance mb-4">
            Integrated capabilities across the entire project lifecycle
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            From feasibility studies and architectural engineering to heavy civil infrastructure and long-term facility maintenance, select any discipline below to inspect scope and deliverables.
          </p>
        </div>

        {/* Asymmetric Split: Interactive Editorial Service List + Active Specification Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: 5 Numbered Service Selectors */}
          <div className="lg:col-span-5 divide-y divide-slate-200 border-y border-slate-200">
            {CORE_SERVICES.map((service) => {
              const isSelected = service.id === activeService.id;
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => setActiveServiceId(service.id)}
                  aria-pressed={isSelected}
                  className={`w-full text-left py-5 px-4 transition-colors duration-150 flex items-start justify-between gap-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 ${
                    isSelected ? 'bg-slate-900 text-white' : 'bg-white hover:bg-slate-50 text-slate-900'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-baseline gap-3">
                      <span
                        className={`font-mono text-xs font-semibold tabular-nums shrink-0 ${
                          isSelected ? 'text-amber-400' : 'text-amber-700'
                        }`}
                      >
                        {service.number}.
                      </span>
                      <span className="font-display text-lg font-bold tracking-tight">
                        {service.title}
                      </span>
                    </div>
                    <p
                      className={`text-xs mt-1.5 pl-7 line-clamp-2 ${
                        isSelected ? 'text-slate-300' : 'text-slate-500'
                      }`}
                    >
                      {service.deliverables.join(' · ')}
                    </p>
                  </div>
                  <ArrowRight
                    className={`w-4 h-4 shrink-0 mt-1 transition-transform duration-150 ${
                      isSelected ? 'text-amber-400 translate-x-0.5' : 'text-slate-400'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          {/* Right: Active Discipline Specification Panel */}
          <div className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-lg p-6 sm:p-8 lg:p-10">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-200">
              <div>
                <p className="font-mono text-xs font-semibold text-amber-700 tabular-nums mb-1">
                  Discipline {activeService.number} of 05
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
                  {activeService.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onSelectServiceForQuote(activeService.title)}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 focus-visible:ring-offset-2"
              >
                <span>Request Quote for This Service</span>
                <ArrowRight className="w-4 h-4 text-amber-400" aria-hidden="true" />
              </button>
            </div>

            <p className="text-base text-slate-700 leading-relaxed mt-6 mb-8">
              {activeService.summary}
            </p>

            <div className="space-y-6">
              <div>
                <h4 className="font-display text-sm font-bold text-slate-900 mb-3">
                  Core Deliverables
                </h4>
                <ul className="space-y-3">
                  {activeService.deliverables.map((deliverable) => (
                    <li
                      key={deliverable}
                      className="flex items-start gap-3 text-sm sm:text-base text-slate-700"
                    >
                      <Check
                        className="w-4 h-4 text-amber-700 shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>{deliverable}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-xs font-semibold text-slate-500 mb-1.5">
                    Target Outcome
                  </h4>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {activeService.outcome}
                  </p>
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-slate-500 mb-1.5">
                    Typical Engagements
                  </h4>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {activeService.idealFor}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Other Services: Trade Execution, MEP & Material Supply */}
        <div className="mt-16 pt-16 border-t border-slate-200">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Editorial Lead Cell balancing the 3x2 Grid */}
            <div className="bg-slate-900 text-slate-100 rounded-lg p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold text-amber-400 tracking-wide mb-2">
                  Our Other Services
                </p>
                <h3 className="font-display text-2xl font-bold text-white text-balance mb-3">
                  Specialized Trade, MEP &amp; Material Supply
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Beyond full-scale civil and building contracts, we offer dedicated block manufacturing, solar energy, electrical, plumbing, and general construction services for standalone projects and active sites.
                </p>
              </div>
              <div className="pt-6 mt-6 border-t border-slate-800">
                <p className="text-xs text-slate-400">
                  Available for residential, commercial, and institutional clients across Enugu, Anambra, and Delta.
                </p>
              </div>
            </div>

            {OTHER_SERVICES.map((item) => (
              <div
                key={item.id}
                className="bg-slate-50 border border-slate-200 rounded-lg p-6 sm:p-7 flex flex-col justify-between transition-colors duration-150 hover:border-slate-300"
              >
                <div>
                  <span className="font-mono text-xs font-semibold text-amber-700 tabular-nums">
                    {item.number}
                  </span>
                  <h4 className="font-display text-lg font-bold text-slate-900 mt-1.5 mb-2.5">
                    {item.title}
                  </h4>
                  <p className="text-sm text-slate-600 leading-relaxed mb-4">
                    {item.summary}
                  </p>
                  <ul className="space-y-2 mb-6">
                    {item.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700"
                      >
                        <Check
                          className="w-4 h-4 text-amber-700 shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-slate-200">
                  <button
                    type="button"
                    onClick={() => onSelectServiceForQuote(item.title)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-900 hover:text-amber-700 transition-colors cursor-pointer whitespace-nowrap shrink-0 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 rounded"
                  >
                    <span>Request Quote</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
