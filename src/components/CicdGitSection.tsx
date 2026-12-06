import { GITHUB_WORKFLOW_DATA, JENKINS_GUIDE_STEPS } from '../data/frameworkDocs';

interface CicdGitSectionProps {
  onNavigateToCode: (filePath: string) => void;
}

export function CicdGitSection({ onNavigateToCode }: CicdGitSectionProps) {
  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">
          Jenkins CI/CD Pipeline & GitHub Engineering Workflow
        </h1>
        <p className="mt-1 text-sm text-slate-600 max-w-3xl">
          Step-by-step setup for automated nightly and pull-request execution in Jenkins, Maven Surefire parameterization, and team Git branching standards.
        </p>
      </div>

      {/* Section 11: Jenkins Integration */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <h2 className="text-xl font-semibold text-slate-900">
            01. Jenkins Installation, Job Setup & Automated Execution
          </h2>
          <button
            type="button"
            onClick={() => onNavigateToCode('Jenkinsfile')}
            className="text-xs font-medium text-blue-600 hover:text-blue-700 whitespace-nowrap"
          >
            Inspect Jenkinsfile →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {JENKINS_GUIDE_STEPS.map((item) => (
            <div
              key={item.step}
              className="bg-white border border-slate-200 rounded-xl p-6"
            >
              <h3 className="text-base font-semibold text-slate-900">
                {item.step}
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                {item.details}
              </p>
            </div>
          ))}
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
          <h3 className="text-base font-semibold text-slate-900">
            Essential Maven CLI Commands for Local & Jenkins Runs
          </h3>
          <pre className="p-4 rounded-lg bg-slate-900 text-slate-100 text-xs font-mono overflow-x-auto leading-relaxed">
{`# 1. Bootstrap TestData.xlsx workbook via Apache POI
mvn test-compile exec:java -Dexec.mainClass="com.shoppulse.utils.TestDataGenerator" -Dexec.classpathScope=test

# 2. Run Primary Regression Suite on Chrome (Local)
mvn clean test -DsuiteXmlFile=testng.xml -Dbrowser=chrome -Dheadless=false

# 3. Run Cross-Browser Parallel Suite in Headless CI Mode
mvn clean test -DsuiteXmlFile=crossbrowser.xml -Dheadless=true

# 4. Run Only Smoke-Tagged Tests
mvn test -DsuiteXmlFile=testng.xml -Dgroups=smoke -Dheadless=true`}
          </pre>
        </div>
      </section>

      {/* Section 12: GitHub Integration */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <h2 className="text-xl font-semibold text-slate-900">
            02. GitHub Branching Strategy & Conventional Commit Standards
          </h2>
          <button
            type="button"
            onClick={() => onNavigateToCode('.gitignore')}
            className="text-xs font-medium text-blue-600 hover:text-blue-700 whitespace-nowrap"
          >
            Inspect .gitignore →
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="px-5 py-3.5 border-b border-slate-200 bg-slate-50">
              <h3 className="text-sm font-semibold text-slate-900">
                GitFlow Branching Model
              </h3>
            </div>
            <div className="divide-y divide-slate-200">
              {GITHUB_WORKFLOW_DATA.branchStrategy.map((b) => (
                <div key={b.branch} className="p-4">
                  <p className="text-xs font-mono font-semibold text-blue-700">
                    {b.branch}
                  </p>
                  <p className="mt-1 text-sm text-slate-600">{b.purpose}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="px-5 py-3.5 border-b border-slate-200 bg-slate-50">
              <h3 className="text-sm font-semibold text-slate-900">
                Conventional Commit Examples
              </h3>
            </div>
            <div className="p-5 space-y-3">
              <p className="text-sm text-slate-600">
                Enforce standardized <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">type(scope): subject</code> commit messages so Jenkins changelogs and release notes stay searchable.
              </p>
              <ul className="space-y-2 text-xs font-mono text-slate-800 bg-slate-50 border border-slate-200 rounded-lg p-4">
                {GITHUB_WORKFLOW_DATA.commitStandards.map((msg) => (
                  <li key={msg}>{msg}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
