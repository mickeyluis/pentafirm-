import { COMPANY_INFO, COMPANY_LOGO } from '../data/companyData';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-slate-800">
          {/* Brand Summary */}
          <div className="md:col-span-5">
            <div className="inline-block bg-white rounded-md p-2 mb-4">
              <img
                src={COMPANY_LOGO}
                alt="Pentafirm Integrated Services Ltd official logo"
                className="h-20 w-auto object-contain"
              />
            </div>
            <p className="font-display text-lg font-bold text-white mb-1">
              {COMPANY_INFO.legalName}
            </p>
            <p className="text-sm text-amber-400 font-medium mb-3">
              {COMPANY_INFO.tagline}
            </p>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Construction, civil engineering, architectural design, renovation, and project consultancy operating under Nigerian statutory compliance.
            </p>
          </div>

          {/* Navigation Mirror */}
          <div className="md:col-span-3">
            <p className="text-xs font-semibold text-slate-400 mb-3">Navigation</p>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Core Services
                </a>
              </li>
              <li>
                <a href="#projects" className="hover:text-white transition-colors">
                  Featured Projects
                </a>
              </li>
              <li>
                <a href="#standards" className="hover:text-white transition-colors">
                  Standards &amp; Coverage
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  Contact &amp; Quote
                </a>
              </li>
            </ul>
          </div>

          {/* Office Contact */}
          <div className="md:col-span-4">
            <p className="text-xs font-semibold text-slate-400 mb-3">Nsukka Headquarters</p>
            <div className="space-y-2 text-sm text-slate-300">
              <p className="leading-relaxed">{COMPANY_INFO.address}</p>
              <p className="font-mono tabular-nums">
                Tel:{' '}
                <a href={COMPANY_INFO.phoneHref} className="hover:text-white transition-colors">
                  {COMPANY_INFO.phoneDisplay}
                </a>
              </p>
              <p className="font-mono tabular-nums">
                WhatsApp:{' '}
                <a
                  href={`https://wa.me/${COMPANY_INFO.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  {COMPANY_INFO.whatsappDisplay}
                </a>
              </p>
              <p className="text-slate-400">{COMPANY_INFO.workingHours}</p>
              <div className="pt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                <a
                  href={COMPANY_INFO.social.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-200 hover:text-amber-400 underline underline-offset-4 decoration-slate-700 transition-colors"
                >
                  Instagram
                </a>
                <span aria-hidden="true" className="text-slate-600">
                  ·
                </span>
                <a
                  href={COMPANY_INFO.social.tiktok.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-200 hover:text-amber-400 underline underline-offset-4 decoration-slate-700 transition-colors"
                >
                  TikTok
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Quiet Copyright & Legal Notice */}
        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-400">
          <p>
            &copy; {currentYear} {COMPANY_INFO.legalName}. All rights reserved.
          </p>
          <p className="font-mono tabular-nums text-slate-400">
            {COMPANY_INFO.rcNumber} · Enugu, Anambra, Delta &amp; Regional Nigeria
          </p>
        </div>
      </div>
    </footer>
  );
}
