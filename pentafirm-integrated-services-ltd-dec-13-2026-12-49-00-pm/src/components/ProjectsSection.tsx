import { useState } from 'react';
import { ArrowUpRight, X, Check } from 'lucide-react';
import { FEATURED_PROJECTS, ProjectItem } from '../data/companyData';
import { ResilientImage } from './ResilientImage';

interface ProjectsSectionProps {
  onInquireProject: (projectTitle: string, category: string) => void;
}

const CATEGORIES = [
  'All Projects',
  'Buildings',
  'Civil & Roads',
  'Engineering & Renovation',
] as const;

type FilterCategory = (typeof CATEGORIES)[number];

export function ProjectsSection({ onInquireProject }: ProjectsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<FilterCategory>('All Projects');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    selectedCategory === 'All Projects'
      ? FEATURED_PROJECTS
      : FEATURED_PROJECTS.filter((project) => project.category === selectedCategory);

  return (
    <section id="projects" className="bg-slate-50 py-16 lg:py-24 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Interactive Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-amber-700 tracking-wide mb-2">
              Selected Regional Portfolio
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 text-balance">
              Representative builds across Enugu, Anambra, and Delta
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter projects by discipline"
            className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg self-start lg:self-auto"
          >
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={isActive}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 ${
                    isActive
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project, index) => {
            const isFeaturedWide = filteredProjects.length % 2 === 1 && index === 0;
            return (
              <article
                key={project.id}
                className={`group bg-white border border-slate-200 rounded-lg overflow-hidden transition-colors duration-150 hover:border-slate-300 ${
                  isFeaturedWide
                    ? 'md:col-span-2 grid grid-cols-1 lg:grid-cols-12 items-stretch'
                    : 'flex flex-col justify-between'
                }`}
              >
                <div className={isFeaturedWide ? 'lg:col-span-7' : ''}>
                  <div
                    className={`w-full overflow-hidden bg-slate-950 ${
                      isFeaturedWide
                        ? 'aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[380px] border-b lg:border-b-0 lg:border-r border-slate-200'
                        : 'aspect-[4/3] border-b border-slate-200'
                    }`}
                  >
                    {project.video ? (
                      <video
                        src={project.video}
                        controls
                        playsInline
                        preload="metadata"
                        aria-label={`Project walkthrough video for ${project.title}`}
                        className="w-full h-full object-contain bg-slate-950"
                      />
                    ) : (
                      <ResilientImage
                        src={project.image}
                        alt={`${project.title} in ${project.location}`}
                        fallbackLabel={project.title}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    )}
                  </div>
                </div>

                <div
                  className={
                    isFeaturedWide
                      ? 'lg:col-span-5 flex flex-col justify-between'
                      : 'flex flex-col justify-between flex-1'
                  }
                >
                  <div className="p-6 sm:p-7">
                    {/* Unboxed Metadata Line */}
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 mb-2.5">
                      <span className="font-medium text-amber-700">{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.location}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{project.year}</span>
                    </div>

                    <h3
                      className={`font-display font-bold text-slate-900 mb-2 ${
                        isFeaturedWide ? 'text-2xl sm:text-[1.65rem] leading-tight' : 'text-xl'
                      }`}
                    >
                      {project.title}
                    </h3>

                    <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed mb-5">
                      {project.description}
                    </p>
                  </div>

                  {/* Quantified Metrics + Detail Action */}
                  <div className="px-6 sm:px-7 pb-6 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-6">
                      {project.metrics.slice(0, 2).map((metric) => (
                        <div key={metric.label}>
                          <p className="text-[11px] font-medium text-slate-500">{metric.label}</p>
                          <p className="font-mono text-sm font-semibold text-slate-900 tabular-nums">
                            {metric.value}
                          </p>
                        </div>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-900 hover:text-amber-700 transition-colors cursor-pointer whitespace-nowrap shrink-0 py-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 rounded"
                    >
                      <span>Inspect Specifications</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Accessible Project Specification Modal */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="bg-white border border-slate-200 rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="aspect-[16/9] w-full bg-slate-950 relative">
              {activeProject.video ? (
                <video
                  src={activeProject.video}
                  controls
                  playsInline
                  preload="metadata"
                  aria-label={`Project walkthrough video for ${activeProject.title}`}
                  className="w-full h-full object-contain bg-slate-950"
                />
              ) : (
                <ResilientImage
                  src={activeProject.image}
                  alt={activeProject.title}
                  className="w-full h-full object-cover"
                />
              )}
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project specifications"
                className="absolute top-4 right-4 w-10 h-10 rounded-md bg-slate-900/85 text-white hover:bg-slate-900 flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-2">
                <span className="font-semibold text-amber-700">{activeProject.category}</span>
                <span aria-hidden="true">·</span>
                <span>{activeProject.location}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">{activeProject.year}</span>
              </div>

              <h3
                id="project-modal-title"
                className="font-display text-2xl font-bold text-slate-900 mb-2"
              >
                {activeProject.title}
              </h3>
              <p className="text-xs font-medium text-slate-500 mb-4">
                {activeProject.scopeSummary}
              </p>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">
                {activeProject.description}
              </p>

              {/* Metrics Grid */}
              <div className="grid grid-cols-3 gap-4 py-4 px-4 bg-slate-50 border border-slate-200 rounded-md mb-6">
                {activeProject.metrics.map((metric) => (
                  <div key={metric.label}>
                    <p className="text-xs text-slate-500">{metric.label}</p>
                    <p className="font-mono text-sm sm:text-base font-bold text-slate-900 tabular-nums mt-0.5">
                      {metric.value}
                    </p>
                  </div>
                ))}
              </div>

              {/* Technical Specifications */}
              <div className="mb-8">
                <h4 className="font-display text-sm font-bold text-slate-900 mb-3">
                  Engineering &amp; Execution Specifications
                </h4>
                <ul className="space-y-2.5">
                  {activeProject.specifications.map((spec) => (
                    <li key={spec} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <Check
                        className="w-4 h-4 text-amber-700 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  className="px-4 py-2 text-sm font-medium text-slate-700 hover:text-slate-900 rounded-md transition-colors cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const proj = activeProject;
                    setActiveProject(null);
                    onInquireProject(proj.title, proj.category);
                  }}
                  className="px-5 py-2.5 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  Discuss Similar Project
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
