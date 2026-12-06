import { useMemo, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { DEFAULT_RESUME_PROFILE } from '../data/frameworkDocs';
import { ProjectFile, ResumeProfile } from '../types/framework';
import { buildAtsResumeSections } from '../utils/frameworkHelpers';

interface ResumeDocsSectionProps {
  files: ProjectFile[];
  onNavigateToCode: (filePath: string) => void;
}

export function ResumeDocsSection({
  files,
  onNavigateToCode,
}: ResumeDocsSectionProps) {
  const [profile, setProfile] = useState<ResumeProfile>(DEFAULT_RESUME_PROFILE);
  const [activeDocTab, setActiveDocTab] = useState<'resume' | 'report' | 'readme'>('resume');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const resumeData = useMemo(() => buildAtsResumeSections(profile), [profile]);
  const readmeFile = useMemo(
    () => files.find((f) => f.path === 'README.md'),
    [files],
  );

  const copyText = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const fullAtsPlainText = useMemo(() => {
    return [
      resumeData.internshipHeader,
      ...resumeData.internshipBullets.map((b) => `• ${b}`),
      '',
      'PROJECT: ' + resumeData.projectDescription,
      ...resumeData.projectBullets.map((b) => `• ${b}`),
      '',
      'TECHNICAL SKILLS',
      ...resumeData.technicalSkills.map((s) => `${s.label}: ${s.items}`),
      '',
      'KEY ACHIEVEMENTS',
      ...resumeData.achievements.map((a) => `• ${a}`),
    ].join('\n');
  }, [resumeData]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">
            ATS Resume Builder & Project Documentation
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Customize ATS-optimized resume bullets for your internship portfolio, or inspect the formal Project Report and README.md.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg w-fit shrink-0">
          {(
            [
              { id: 'resume', label: 'ATS Resume Kit' },
              { id: 'report', label: 'Project Report' },
              { id: 'readme', label: 'README.md' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveDocTab(tab.id)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition-colors ${
                activeDocTab === tab.id
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {activeDocTab === 'resume' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Customizer Controls */}
          <div className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-5 space-y-4">
            <h2 className="text-base font-semibold text-slate-900">
              Customize Resume Parameters
            </h2>

            <div>
              <label htmlFor="res-role" className="block text-xs font-medium text-slate-700">
                Role Title
              </label>
              <input
                id="res-role"
                type="text"
                value={profile.roleTitle}
                onChange={(e) => setProfile({ ...profile, roleTitle: e.target.value })}
                className="mt-1 w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            <div>
              <label htmlFor="res-company" className="block text-xs font-medium text-slate-700">
                Company / Internship Program
              </label>
              <input
                id="res-company"
                type="text"
                value={profile.companyOrProgram}
                onChange={(e) =>
                  setProfile({ ...profile, companyOrProgram: e.target.value })
                }
                className="mt-1 w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            <div>
              <label htmlFor="res-duration" className="block text-xs font-medium text-slate-700">
                Duration
              </label>
              <input
                id="res-duration"
                type="text"
                value={profile.duration}
                onChange={(e) => setProfile({ ...profile, duration: e.target.value })}
                className="mt-1 w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            <div>
              <label htmlFor="res-app" className="block text-xs font-medium text-slate-700">
                Target E-Commerce App Name
              </label>
              <input
                id="res-app"
                type="text"
                value={profile.targetAppName}
                onChange={(e) =>
                  setProfile({ ...profile, targetAppName: e.target.value })
                }
                className="mt-1 w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="res-cases" className="block text-xs font-medium text-slate-700">
                  Automated Cases
                </label>
                <input
                  id="res-cases"
                  type="text"
                  value={profile.testCaseCount}
                  onChange={(e) =>
                    setProfile({ ...profile, testCaseCount: e.target.value })
                  }
                  className="mt-1 w-full px-3 py-2 text-sm font-mono border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>
              <div>
                <label htmlFor="res-reduction" className="block text-xs font-medium text-slate-700">
                  Time Saved
                </label>
                <input
                  id="res-reduction"
                  type="text"
                  value={profile.regressionReduction}
                  onChange={(e) =>
                    setProfile({ ...profile, regressionReduction: e.target.value })
                  }
                  className="mt-1 w-full px-3 py-2 text-sm font-mono border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>
            </div>

            <button
              type="button"
              onClick={() => copyText('full-ats', fullAtsPlainText)}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium bg-blue-600 text-white hover:bg-blue-700 transition-colors"
            >
              {copiedKey === 'full-ats' ? (
                <>
                  <Check className="w-4 h-4" aria-hidden="true" />
                  <span>Copied Complete ATS Block</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" aria-hidden="true" />
                  <span>Copy Full ATS Resume Text</span>
                </>
              )}
            </button>
          </div>

          {/* Live ATS Output */}
          <div className="lg:col-span-8 space-y-6">
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-base font-semibold text-slate-900">
                  01. Internship Experience Bullet Points
                </h3>
                <button
                  type="button"
                  onClick={() =>
                    copyText(
                      'exp',
                      [resumeData.internshipHeader, ...resumeData.internshipBullets.map((b) => `• ${b}`)].join('\n'),
                    )
                  }
                  className="text-xs font-medium text-blue-600 hover:text-blue-700 whitespace-nowrap"
                >
                  {copiedKey === 'exp' ? 'Copied' : 'Copy Section'}
                </button>
              </div>
              <p className="text-sm font-semibold text-slate-800">
                {resumeData.internshipHeader}
              </p>
              <ul className="space-y-2.5 text-sm text-slate-700 leading-relaxed list-disc pl-5">
                {resumeData.internshipBullets.map((bullet, idx) => (
                  <li key={idx}>{bullet}</li>
                ))}
              </ul>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-base font-semibold text-slate-900">
                  02. Project Description & Architecture Bullets
                </h3>
                <button
                  type="button"
                  onClick={() =>
                    copyText(
                      'proj',
                      [resumeData.projectDescription, ...resumeData.projectBullets.map((b) => `• ${b}`)].join('\n'),
                    )
                  }
                  className="text-xs font-medium text-blue-600 hover:text-blue-700 whitespace-nowrap"
                >
                  {copiedKey === 'proj' ? 'Copied' : 'Copy Section'}
                </button>
              </div>
              <p className="text-sm text-slate-800 leading-relaxed">
                {resumeData.projectDescription}
              </p>
              <ul className="space-y-2 text-sm text-slate-700 leading-relaxed list-disc pl-5">
                {resumeData.projectBullets.map((bullet, idx) => (
                  <li key={idx}>{bullet}</li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
                <h3 className="text-base font-semibold text-slate-900">
                  03. Technical Skills Matrix
                </h3>
                <dl className="space-y-2.5 text-sm">
                  {resumeData.technicalSkills.map((skill) => (
                    <div key={skill.label}>
                      <dt className="text-xs font-semibold text-slate-500">
                        {skill.label}
                      </dt>
                      <dd className="mt-0.5 text-slate-800">{skill.items}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
                <h3 className="text-base font-semibold text-slate-900">
                  04. Quantifiable Achievements
                </h3>
                <ul className="space-y-2.5 text-sm text-slate-700 leading-relaxed list-disc pl-5">
                  {resumeData.achievements.map((ach, idx) => (
                    <li key={idx}>{ach}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeDocTab === 'report' && (
        <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6 max-w-4xl">
          <div className="border-b border-slate-200 pb-4">
            <p className="text-xs font-mono text-blue-600">
              Formal Academic & Internship Project Report
            </p>
            <h2 className="mt-1 text-xl font-semibold text-slate-900">
              ShopPulse E-Commerce End-to-End Test Automation Framework
            </h2>
          </div>

          <div className="space-y-5 text-sm text-slate-700 leading-relaxed">
            <div>
              <h3 className="text-base font-semibold text-slate-900">
                1. Executive Summary
              </h3>
              <p className="mt-1.5">
                Modern e-commerce storefronts release daily catalog, pricing, and checkout updates where manual regression testing creates release bottlenecks. This project establishes an enterprise-grade, hybrid (Page Object Model + Data-Driven) Selenium WebDriver automation framework built on Java 17, TestNG, and Apache Maven.
              </p>
            </div>

            <div>
              <h3 className="text-base font-semibold text-slate-900">
                2. Architecture Diagram Narrative
              </h3>
              <p className="mt-1.5">
                Execution begins when Jenkins or a developer invokes <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">mvn test</code>, passing suite XML and browser parameters to Maven Surefire. TestNG initializes <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">TestListener</code> and <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">AnnotationTransformer</code>, then triggers <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">BaseTest.setUp()</code> which provisions an isolated browser session inside <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">DriverFactory</code>’s <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">ThreadLocal&lt;WebDriver&gt;</code>. Test classes read Excel rows via <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">ExcelUtils</code>, delegate UI interactions to Page Objects inheriting <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">BasePage</code> and <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">WaitUtils</code>, and validate outcomes via TestNG Assertions. Upon completion or failure, <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">ScreenshotUtils</code>, <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">ExtentReportManager</code>, <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">Log4j2</code>, and <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">EmailReportUtils</code> capture, log, and distribute complete audit evidence.
              </p>
            </div>

            <div>
              <h3 className="text-base font-semibold text-slate-900">
                3. Key Engineering Outcomes
              </h3>
              <ul className="mt-1.5 list-disc pl-5 space-y-1.5">
                <li>Zero hardcoded <code className="text-xs bg-slate-100 px-1 py-0.5 rounded">Thread.sleep</code> calls—deterministic Explicit & Fluent waits eliminate timing flakiness.</li>
                <li>Parallel-safe cross-browser execution across Chrome, Firefox, and Edge via <code className="text-xs bg-slate-100 px-1 py-0.5 rounded">crossbrowser.xml</code>.</li>
                <li>Self-contained Extent HTML reports embedding Base64 failure screenshots suitable for Jenkins archiving and stakeholder email distribution.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {activeDocTab === 'readme' && readmeFile && (
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="px-5 py-3.5 border-b border-slate-200 bg-slate-50 flex items-center justify-between gap-4">
            <span className="text-xs font-mono font-semibold text-slate-800">
              README.md
            </span>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => copyText('readme', readmeFile.content)}
                className="text-xs font-medium text-blue-600 hover:text-blue-700"
              >
                {copiedKey === 'readme' ? 'Copied README.md' : 'Copy README.md'}
              </button>
              <button
                type="button"
                onClick={() => onNavigateToCode('README.md')}
                className="text-xs font-medium text-slate-700 hover:text-slate-900"
              >
                Open in Source Explorer →
              </button>
            </div>
          </div>
          <pre className="p-6 text-xs font-mono text-slate-800 overflow-x-auto leading-relaxed whitespace-pre-wrap">
            {readmeFile.content}
          </pre>
        </div>
      )}
    </div>
  );
}
