import { COMPANY_INFO, COMPANY_LOGO, TEAM_IMAGE, WHY_CHOOSE_US } from '../data/companyData';
import { ResilientImage } from './ResilientImage';

export function AboutSection() {
  return (
    <section id="about" className="bg-slate-50 py-16 lg:py-24 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Overview & Mission Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch mb-16">
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold text-amber-700 tracking-wide mb-3">
                About Pentafirm Integrated Services Ltd
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 text-balance mb-6">
                Engineering reliability where quality meets lasting trust.
              </h2>

              <div className="space-y-4 text-slate-600 text-base leading-relaxed">
                <p>
                  Pentafirm Integrated Services Ltd is a premier construction and civil engineering firm headquartered in Nsukka, Enugu State, Nigeria. Driven by structural precision and transparent project governance, we serve private, commercial, and institutional clients across Enugu, Anambra, Delta, and neighbouring states.
                </p>
                <p>
                  Our mission is to deliver superior construction and engineering solutions while upholding uncompromising standards of structural integrity, ethical conduct, and client satisfaction—ensuring every project meets and exceeds expectations from initial feasibility through final commissioning.
                </p>
              </div>
            </div>

            {/* Legal Compliance Statement with Official Company Emblem */}
            <div className="mt-8 p-5 bg-white border border-slate-200 rounded-lg">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <img
                  src={COMPANY_LOGO}
                  alt="Pentafirm Integrated Services Ltd official emblem"
                  className="w-20 h-20 object-contain shrink-0 rounded-sm border border-slate-100 p-1 bg-white"
                />
                <div>
                  <h3 className="font-display text-sm font-bold text-slate-900 mb-1">
                    Corporate Governance &amp; Legal Compliance ({COMPANY_INFO.rcNumber})
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Pentafirm Integrated Services Ltd operates in full compliance with Nigerian corporate and engineering regulations. We hold statutory registrations, technical certifications, and environmental clearances required for ethical, inspectable site delivery.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Engineering Team Photography */}
          <div className="lg:col-span-6">
            <div className="relative h-72 sm:h-96 lg:h-full min-h-[340px] rounded-lg overflow-hidden border border-slate-200 bg-slate-900">
              <ResilientImage
                src={TEAM_IMAGE}
                alt="Pentafirm civil and structural engineers reviewing architectural drawings on site"
                fallbackLabel="Multidisciplinary Engineering & Site Supervision Team"
                className="w-full h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent"
              />
              <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6 text-white">
                <p className="text-xs font-medium text-amber-400 mb-1">
                  Field Supervision &amp; Quality Control
                </p>
                <p className="text-sm text-slate-100 leading-snug max-w-md">
                  On-site engineering reviews verify reinforcement schedules, concrete mix ratios, and drainage grades at every milestone.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Why Choose Us — Clean Hairline Grid */}
        <div className="pt-12 border-t border-slate-200">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold text-amber-700 tracking-wide mb-2">
                Why Choose Pentafirm
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
                Four operational standards governing every build
              </h3>
            </div>
            <p className="text-sm text-slate-500 max-w-md">
              Built to eliminate cost surprises, unverified materials, and schedule drift on complex sites.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_CHOOSE_US.map((pillar) => (
              <div
                key={pillar.number}
                className="bg-white border border-slate-200 rounded-lg p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-xs font-semibold text-amber-700 tabular-nums">
                    {pillar.number}
                  </span>
                  <h4 className="font-display text-lg font-bold text-slate-900 mt-2 mb-3">
                    {pillar.title}
                  </h4>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
