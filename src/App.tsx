import { useEffect, useState } from 'react';
import { CicdGitSection } from './components/CicdGitSection';
import { DataReportsSection } from './components/DataReportsSection';
import { InterviewSection } from './components/InterviewSection';
import { OverviewSection } from './components/OverviewSection';
import { ResumeDocsSection } from './components/ResumeDocsSection';
import { Sidebar } from './components/Sidebar';
import { SourceCodeSection } from './components/SourceCodeSection';
import { TopBar } from './components/TopBar';
import { ALL_INTERVIEW_QUESTIONS } from './data/interviewQuestions';
import { ALL_PROJECT_FILES } from './data/projectFiles';
import { WorkspaceSection } from './types/framework';
import { buildZipArchive } from './utils/zipBuilder';

const REVIEWED_STORAGE_KEY = 'shoppulse_qa_reviewed_questions_v1';

export default function App() {
  const [activeSection, setActiveSection] = useState<WorkspaceSection>('overview');
  const [selectedFilePath, setSelectedFilePath] = useState<string>(
    ALL_PROJECT_FILES[0].path,
  );
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  const [reviewedIds, setReviewedIds] = useState<string[]>(() => {
    try {
      const stored = localStorage.getItem(REVIEWED_STORAGE_KEY);
      if (!stored) return [];
      const parsed = JSON.parse(stored);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(REVIEWED_STORAGE_KEY, JSON.stringify(reviewedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [reviewedIds]);

  const handleToggleReviewed = (id: string) => {
    setReviewedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleNavigateToCode = (filePath?: string) => {
    if (filePath) {
      setSelectedFilePath(filePath);
    }
    setActiveSection('code');
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleSelectSection = (section: WorkspaceSection) => {
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleDownloadZip = () => {
    const entries = ALL_PROJECT_FILES.map((file) => ({
      path: `shoppulse-ecommerce-automation/${file.path}`,
      content: file.content,
    }));
    const zipBytes = buildZipArchive(entries);
    const blob = new Blob([zipBytes.buffer as ArrayBuffer], {
      type: 'application/zip',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'shoppulse-ecommerce-automation.zip';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);

    setDownloadSuccess(true);
    setTimeout(() => setDownloadSuccess(false), 2500);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <TopBar
        activeSection={activeSection}
        onSelectSection={handleSelectSection}
        onDownloadZip={handleDownloadZip}
        downloadSuccess={downloadSuccess}
        mobileNavOpen={mobileNavOpen}
        onToggleMobileNav={() => setMobileNavOpen((prev) => !prev)}
      />

      <div className="flex-1 flex max-w-[1440px] w-full mx-auto">
        <Sidebar
          activeSection={activeSection}
          onSelectSection={handleSelectSection}
          totalFiles={ALL_PROJECT_FILES.length}
          reviewedCount={reviewedIds.length}
          totalQuestions={ALL_INTERVIEW_QUESTIONS.length}
          mobileOpen={mobileNavOpen}
          onCloseMobile={() => setMobileNavOpen(false)}
        />

        <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8">
          {activeSection === 'overview' && (
            <OverviewSection
              files={ALL_PROJECT_FILES}
              onNavigateToCode={handleNavigateToCode}
              onNavigateSection={handleSelectSection}
            />
          )}

          {activeSection === 'code' && (
            <SourceCodeSection
              files={ALL_PROJECT_FILES}
              selectedPath={selectedFilePath}
              onSelectPath={setSelectedFilePath}
              onDownloadAllZip={handleDownloadZip}
            />
          )}

          {activeSection === 'data-reports' && (
            <DataReportsSection onNavigateToCode={handleNavigateToCode} />
          )}

          {activeSection === 'cicd-git' && (
            <CicdGitSection onNavigateToCode={handleNavigateToCode} />
          )}

          {activeSection === 'interview' && (
            <InterviewSection
              questions={ALL_INTERVIEW_QUESTIONS}
              reviewedIds={reviewedIds}
              onToggleReviewed={handleToggleReviewed}
            />
          )}

          {activeSection === 'resume-docs' && (
            <ResumeDocsSection
              files={ALL_PROJECT_FILES}
              onNavigateToCode={handleNavigateToCode}
            />
          )}
        </main>
      </div>

      <footer className="border-t border-slate-200 bg-white">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <span>
            ShopPulse QA Automation Framework · Java 17 · Selenium 4 · TestNG · Maven
          </span>
          <button
            type="button"
            onClick={handleDownloadZip}
            className="text-blue-600 hover:text-blue-700 font-medium"
          >
            Export Complete Maven Project (.zip)
          </button>
        </div>
      </footer>
    </div>
  );
}
