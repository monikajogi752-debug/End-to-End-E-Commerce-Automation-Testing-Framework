import {
  BookOpen,
  Code2,
  FileSpreadsheet,
  FileText,
  GitBranch,
  Layers,
} from 'lucide-react';
import { WorkspaceSection } from '../types/framework';

interface SidebarProps {
  activeSection: WorkspaceSection;
  onSelectSection: (section: WorkspaceSection) => void;
  totalFiles: number;
  reviewedCount: number;
  totalQuestions: number;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

const SIDEBAR_ITEMS: {
  id: WorkspaceSection;
  label: string;
  sublabel: string;
  icon: typeof Layers;
}[] = [
  {
    id: 'overview',
    label: 'Overview & Architecture',
    sublabel: 'Scope, POM & 9 modules',
    icon: Layers,
  },
  {
    id: 'code',
    label: 'Java Source & Maven',
    sublabel: 'Runnable framework files',
    icon: Code2,
  },
  {
    id: 'data-reports',
    label: 'Excel & Extent Reports',
    sublabel: 'Apache POI, Log4j2 & Retry',
    icon: FileSpreadsheet,
  },
  {
    id: 'cicd-git',
    label: 'Jenkins CI/CD & GitHub',
    sublabel: 'Pipeline, Git & commits',
    icon: GitBranch,
  },
  {
    id: 'interview',
    label: 'Interview Question Bank',
    sublabel: '100 Q&As with answers',
    icon: BookOpen,
  },
  {
    id: 'resume-docs',
    label: 'ATS Resume & Docs',
    sublabel: 'Bullets, README & report',
    icon: FileText,
  },
];

export function Sidebar({
  activeSection,
  onSelectSection,
  totalFiles,
  reviewedCount,
  totalQuestions,
  mobileOpen,
  onCloseMobile,
}: SidebarProps) {
  const navContent = (
    <div className="flex flex-col h-full py-6 px-4">
      <div className="px-2 pb-4 border-b border-slate-200">
        <p className="text-xs font-medium text-slate-500">Framework Blueprint</p>
        <p className="mt-1 text-sm font-semibold text-slate-900">
          Selenium 4 · TestNG · Maven
        </p>
      </div>

      <nav aria-label="Framework sections" className="mt-4 space-y-1 flex-1">
        {SIDEBAR_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onSelectSection(item.id);
                onCloseMobile();
              }}
              aria-current={active ? 'page' : undefined}
              className={`w-full text-left flex items-start gap-3 px-3 py-2.5 rounded-lg transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-blue-600 ${
                active
                  ? 'bg-blue-50 text-blue-700'
                  : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <Icon
                className={`w-4 h-4 mt-0.5 shrink-0 ${
                  active ? 'text-blue-600' : 'text-slate-400'
                }`}
                aria-hidden="true"
              />
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-medium leading-5 truncate">
                  {item.label}
                </span>
                <span className="block text-xs text-slate-500 truncate mt-0.5">
                  {item.sublabel}
                </span>
              </span>
            </button>
          );
        })}
      </nav>

      <div className="mt-6 pt-4 border-t border-slate-200 px-2 space-y-2 text-xs text-slate-600">
        <div className="flex items-center justify-between">
          <span>Source files</span>
          <span className="font-mono font-medium text-slate-900 tabular-nums">
            {totalFiles}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span>Interview prep reviewed</span>
          <span className="font-mono font-medium text-slate-900 tabular-nums">
            {reviewedCount}/{totalQuestions}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span>Target JDK</span>
          <span className="font-mono font-medium text-slate-900 tabular-nums">
            Java 17
          </span>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:block w-[272px] shrink-0 border-r border-slate-200 bg-white">
        <div className="sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto">
          {navContent}
        </div>
      </aside>

      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-40 flex">
          <button
            type="button"
            aria-label="Close navigation backdrop"
            onClick={onCloseMobile}
            className="fixed inset-0 bg-slate-900/40"
          />
          <aside className="relative z-50 w-72 max-w-[85vw] bg-white border-r border-slate-200 h-full overflow-y-auto">
            {navContent}
          </aside>
        </div>
      )}
    </>
  );
}
