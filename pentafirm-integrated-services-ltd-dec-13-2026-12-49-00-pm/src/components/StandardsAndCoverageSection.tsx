import { MapPin } from 'lucide-react';
import { COMPANY_INFO, DELIVERY_STEPS, TESTIMONIALS } from '../data/companyData';

export function StandardsAndCoverageSection() {
  return (
    <section id="standards" className="bg-slate-900 text-slate-100 py-16 lg:py-24 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Part 1: 4-Stage Execution Framework */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-amber-400 tracking-wide mb-2">
              Project Delivery Standards
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
              Structured execution from geotechnical study to handover
            </h2>
          </div>
          <p className="text-sm text-slate-300 max-w-md leading-relaxed">
            Every residential, commercial, and civil contract follows four documented engineering checkpoints to protect cost, timeline, and structural safety.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {DELIVERY_STEPS.map((item) => (
            <div
              key={item.step}
              className="bg-slate-950/60 border border-slate-800 rounded-lg p-6"
            >
              <span className="font-mono text-xs font-semibold text-amber-400 tabular-nums">
                Stage {item.step}
              </span>
              <h3 className="font-display text-lg font-bold text-white mt-2 mb-3">
                {item.title}
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">{item.detail}</p>
            </div>
          ))}
        </div>

        {/* Part 2: Regional Coverage & Attributable Client Evidence */}
        <div className="pt-12 border-t border-slate-800 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Areas Served */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold text-amber-400 tracking-wide mb-2">
              Areas Served
            </p>
            <h3 className="font-display text-2xl font-bold text-white mb-4">
              Mobilizing across South-East &amp; South-South Nigeria
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed mb-6">
              From our operational headquarters in Nsukka, Enugu State, our equipment, engineering supervisors, and vetted material logistics deploy seamlessly across state corridors.
            </p>

            <div className="grid grid-cols-2 gap-3 border-t border-slate-800 pt-5">
              {COMPANY_INFO.areasServed.map((stateName) => (
                <div key={stateName} className="flex items-center gap-2.5 text-sm text-slate-200">
                  <MapPin className="w-4 h-4 text-amber-400 shrink-0" aria-hidden="true" />
                  <span>{stateName}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Client Proof Adjacent to Delivery Claims */}
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6">
            {TESTIMONIALS.map((testimonial) => (
              <blockquote
                key={testimonial.name}
                className="bg-slate-950/60 border border-slate-800 rounded-lg p-6 flex flex-col justify-between"
              >
                <p className="text-sm text-slate-200 leading-relaxed mb-6">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>
                <footer className="pt-4 border-t border-slate-800">
                  <p className="font-display text-sm font-bold text-white">
                    {testimonial.name}
                  </p>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {testimonial.role} · {testimonial.organization}
                  </p>
                  <p className="text-xs text-amber-400 mt-1">{testimonial.location}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
