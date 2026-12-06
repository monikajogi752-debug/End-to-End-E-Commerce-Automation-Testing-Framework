import { Download, Menu, X } from 'lucide-react';
import { WorkspaceSection } from '../types/framework';

interface TopBarProps {
  activeSection: WorkspaceSection;
  onSelectSection: (section: WorkspaceSection) => void;
  onDownloadZip: () => void;
  downloadSuccess: boolean;
  mobileNavOpen: boolean;
  onToggleMobileNav: () => void;
}

const TOP_NAV_LINKS: { id: WorkspaceSection; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'code', label: 'Source Code' },
  { id: 'data-reports', label: 'Data & Reports' },
  { id: 'interview', label: 'Interview Prep' },
  { id: 'resume-docs', label: 'Resume & Docs' },
];

export function TopBar({
  activeSection,
  onSelectSection,
  onDownloadZip,
  downloadSuccess,
  mobileNavOpen,
  onToggleMobileNav,
}: TopBarProps) {
  return (
    <header className="sticky top-0 z-30 bg-white border-b border-slate-200">
      <div className="max-w-[1440px] mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-3 md:gap-8">
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleMobileNav}
            aria-label={mobileNavOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg text-slate-700 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-blue-600"
          >
            {mobileNavOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          <a
            href="#overview"
            onClick={(e) => {
              e.preventDefault();
              onSelectSection('overview');
            }}
            className="text-base sm:text-lg font-semibold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            ShopPulse QA
          </a>
        </div>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6">
          {TOP_NAV_LINKS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onSelectSection(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 ${
                  isActive
                    ? 'text-blue-600 border-blue-600'
                    : 'text-slate-600 border-transparent hover:text-slate-900 hover:border-slate-300'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onDownloadZip}
            aria-label="Download Maven ZIP"
            className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg text-xs sm:text-sm font-medium bg-blue-600 text-white hover:bg-blue-700 active:bg-blue-800 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            <Download className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
            <span className="sm:hidden">{downloadSuccess ? 'Downloaded' : 'Maven ZIP'}</span>
            <span className="hidden sm:inline">{downloadSuccess ? 'ZIP Downloaded' : 'Download Maven ZIP'}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
