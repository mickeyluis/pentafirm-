import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, Clock, ExternalLink, Mail, MapPin, MessageSquare, Phone } from 'lucide-react';
import { COMPANY_INFO, CORE_SERVICES, OTHER_SERVICES } from '../data/companyData';

interface ContactSectionProps {
  preselectedService: string;
  preselectedNote: string;
}

interface FormState {
  fullName: string;
  phone: string;
  email: string;
  service: string;
  stateLocation: string;
  details: string;
}

export function ContactSection({
  preselectedService,
  preselectedNote,
}: ContactSectionProps) {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    phone: '',
    email: '',
    service: preselectedService || CORE_SERVICES[0].title,
    stateLocation: 'Enugu State',
    details: preselectedNote || '',
  });
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [submittedSummary, setSubmittedSummary] = useState<FormState | null>(null);

  useEffect(() => {
    if (preselectedService || preselectedNote) {
      setForm((prev) => ({
        ...prev,
        service: preselectedService || prev.service,
        details: preselectedNote || prev.details,
      }));
      setSubmittedSummary(null);
    }
  }, [preselectedService, preselectedNote]);

  const validateForm = (): string | null => {
    if (form.fullName.trim().length < 2) {
      return 'Please enter your full name or organization name.';
    }
    const cleanPhone = form.phone.replace(/[\s\-()]/g, '');
    if (!/^\+?\d{10,15}$/.test(cleanPhone)) {
      return 'Please enter a valid phone number (e.g. 0811 176 6665 or +234 806 560 7435).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      return 'Please enter a valid email address.';
    }
    if (form.details.trim().length < 10) {
      return 'Please provide a brief description of your project scope and site location.';
    }
    return null;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationError = validateForm();
    if (validationError) {
      setErrorMessage(validationError);
      return;
    }
    setErrorMessage('');
    setSubmittedSummary({ ...form });
  };

  const buildWhatsAppLink = (data: FormState) => {
    const message = [
      `Hello Pentafirm Integrated Services Ltd,`,
      `Name: ${data.fullName || 'Prospective Client'}`,
      `Phone: ${data.phone || 'Not provided'}`,
      `Service Needed: ${data.service}`,
      `Project Location: ${data.stateLocation}`,
      `Project Scope: ${data.details || 'Requesting consultation and quote.'}`,
    ].join('\n');
    return `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
  };

  return (
    <section id="contact" className="bg-white py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Direct Office Information */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold text-amber-700 tracking-wide mb-2">
              Contact &amp; Consultation
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 text-balance mb-4">
              Partner with Pentafirm for your next project
            </h2>
            <p className="text-base text-slate-600 leading-relaxed mb-8">
              Experience the Pentafirm difference—where quality meets trust. Reach our engineering and project advisory desk directly by phone, WhatsApp, or visit our Nsukka head office.
            </p>

            <div className="space-y-6 border-t border-slate-200 pt-6">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-slate-500 mb-0.5">Head Office</p>
                  <p className="text-sm text-slate-900 leading-relaxed">{COMPANY_INFO.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-slate-500 mb-0.5">Office Telephone</p>
                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="font-mono text-sm font-semibold text-slate-900 hover:text-amber-700 transition-colors tabular-nums"
                  >
                    {COMPANY_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <MessageSquare className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-slate-500 mb-0.5">WhatsApp Direct</p>
                  <a
                    href={`https://wa.me/${COMPANY_INFO.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-sm font-semibold text-slate-900 hover:text-amber-700 transition-colors tabular-nums"
                  >
                    {COMPANY_INFO.whatsappDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-slate-500 mb-0.5">Project Inquiries Email</p>
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="text-sm font-semibold text-slate-900 hover:text-amber-700 transition-colors"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-slate-500 mb-0.5">Working Hours</p>
                  <p className="text-sm text-slate-900">{COMPANY_INFO.workingHours}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <ExternalLink className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-slate-500 mb-1">Social Channels</p>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm">
                    <a
                      href={COMPANY_INFO.social.instagram.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-slate-900 hover:text-amber-700 underline underline-offset-4 decoration-slate-300 hover:decoration-amber-600 transition-colors"
                    >
                      Instagram ({COMPANY_INFO.social.instagram.handle})
                    </a>
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                    <a
                      href={COMPANY_INFO.social.tiktok.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-slate-900 hover:text-amber-700 underline underline-offset-4 decoration-slate-300 hover:decoration-amber-600 transition-colors"
                    >
                      TikTok ({COMPANY_INFO.social.tiktok.handle})
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-200 flex flex-wrap items-center gap-3">
              <a
                href={`https://wa.me/${COMPANY_INFO.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                <MessageSquare className="w-4 h-4 text-amber-400" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
              <a
                href={COMPANY_INFO.phoneHref}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                <Phone className="w-4 h-4 text-slate-700" aria-hidden="true" />
                <span>Call Office</span>
              </a>
            </div>
          </div>

          {/* Right Column: Validated Project Quote & Consultation Form */}
          <div className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-lg p-6 sm:p-8 lg:p-10">
            {submittedSummary ? (
              <div className="py-6 space-y-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="font-display text-2xl font-bold text-slate-900">
                      Project Inquiry Prepared
                    </h3>
                    <p className="text-sm text-slate-600 mt-1">
                      Thank you, {submittedSummary.fullName}. Our engineering team has recorded your inquiry for{' '}
                      <span className="font-semibold text-slate-900">{submittedSummary.service}</span> in{' '}
                      <span className="font-semibold text-slate-900">{submittedSummary.stateLocation}</span>.
                    </p>
                  </div>
                </div>

                <div className="bg-white border border-slate-200 rounded-md p-5 text-sm space-y-2 text-slate-700">
                  <p>
                    <span className="text-slate-500">Contact Phone:</span>{' '}
                    <span className="font-mono tabular-nums">{submittedSummary.phone}</span>
                  </p>
                  <p>
                    <span className="text-slate-500">Reply Email:</span> {submittedSummary.email}
                  </p>
                  <p>
                    <span className="text-slate-500">Scope Summary:</span> {submittedSummary.details}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={buildWhatsAppLink(submittedSummary)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-md transition-colors whitespace-nowrap shrink-0"
                  >
                    <MessageSquare className="w-4 h-4 text-amber-400" aria-hidden="true" />
                    <span>Send Brief Directly via WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmittedSummary(null)}
                    className="px-4 py-2.5 text-sm font-semibold text-slate-700 hover:text-slate-900 rounded-md transition-colors cursor-pointer"
                  >
                    Submit Another Request
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="pb-4 border-b border-slate-200">
                  <h3 className="font-display text-xl font-bold text-slate-900">
                    Request a Project Consultation or Quote
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1">
                    Share your site state, required service, and timeline. We respond during working hours (Mon – Sat, 9am – 6pm).
                  </p>
                </div>

                {errorMessage && (
                  <div
                    role="alert"
                    className="p-3.5 text-sm font-medium text-red-800 bg-red-50 border border-red-200 rounded-md"
                  >
                    {errorMessage}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Full Name / Organization
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      required
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      placeholder="e.g. Chinedu Nwosu"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-md text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-600 focus:border-amber-600"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Phone / WhatsApp Number
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="e.g. 0806 560 7435"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-md text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-600 focus:border-amber-600"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@organization.com"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-md text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-600 focus:border-amber-600"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="stateLocation"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Project State / Location
                    </label>
                    <select
                      id="stateLocation"
                      value={form.stateLocation}
                      onChange={(e) => setForm({ ...form, stateLocation: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-md text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-600 focus:border-amber-600"
                    >
                      {COMPANY_INFO.areasServed.map((area) => (
                        <option key={area} value={area}>
                          {area}
                        </option>
                      ))}
                      <option value="Other Nigerian State">Other Nigerian State</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="service"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Primary Service Required
                  </label>
                  <select
                    id="service"
                    value={form.service}
                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-md text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-600 focus:border-amber-600"
                  >
                    <optgroup label="Core Engineering & Consultancy">
                      {CORE_SERVICES.map((svc) => (
                        <option key={svc.id} value={svc.title}>
                          {svc.number}. {svc.title}
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="Trade, MEP & Material Supply">
                      {OTHER_SERVICES.map((svc) => (
                        <option key={svc.id} value={svc.title}>
                          {svc.title}
                        </option>
                      ))}
                    </optgroup>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="details"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Project Scope &amp; Site Details
                  </label>
                  <textarea
                    id="details"
                    rows={4}
                    required
                    value={form.details}
                    onChange={(e) => setForm({ ...form, details: e.target.value })}
                    placeholder="Briefly describe the project type (residential, commercial, road/drainage, renovation), approximate plot or span, and target start timeline."
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-md text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-600 focus:border-amber-600"
                  />
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="px-6 py-3 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 focus-visible:ring-offset-2"
                  >
                    Submit Quote Request
                  </button>

                  <a
                    href={buildWhatsAppLink(form)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-slate-700 hover:text-amber-700 underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
                  >
                    Or send directly via WhatsApp
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
