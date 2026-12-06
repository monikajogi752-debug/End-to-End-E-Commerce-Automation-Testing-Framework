import { useMemo, useState } from 'react';
import {
  EXCEL_SHEETS,
  SAMPLE_EXTENT_RECORDS,
} from '../data/frameworkDocs';
import { computeExtentSummary } from '../utils/frameworkHelpers';

interface DataReportsSectionProps {
  onNavigateToCode: (filePath: string) => void;
}

export function DataReportsSection({ onNavigateToCode }: DataReportsSectionProps) {
  const [activeSheetName, setActiveSheetName] = useState<string>(
    EXCEL_SHEETS[0].sheetName,
  );
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'PASS' | 'RETRY_PASS' | 'FAIL'>('ALL');
  const [selectedTestId, setSelectedTestId] = useState<string>(
    SAMPLE_EXTENT_RECORDS[0].id,
  );

  const activeSheet =
    EXCEL_SHEETS.find((s) => s.sheetName === activeSheetName) ?? EXCEL_SHEETS[0];

  const extentSummary = useMemo(
    () => computeExtentSummary(SAMPLE_EXTENT_RECORDS),
    [],
  );

  const filteredRecords = useMemo(() => {
    if (statusFilter === 'ALL') return SAMPLE_EXTENT_RECORDS;
    return SAMPLE_EXTENT_RECORDS.filter((r) => r.status === statusFilter);
  }, [statusFilter]);

  const selectedRecord =
    filteredRecords.find((r) => r.id === selectedTestId) ??
    filteredRecords[0] ??
    SAMPLE_EXTENT_RECORDS[0];

  const statusTextClass = (status: string) => {
    if (status === 'PASS') return 'text-green-700 font-semibold';
    if (status === 'RETRY_PASS') return 'text-amber-700 font-semibold';
    return 'text-red-700 font-semibold';
  };

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">
          Data-Driven Testing, ExtentReports & Advanced Reliability
        </h1>
        <p className="mt-1 text-sm text-slate-600 max-w-3xl">
          Inspect the Apache POI Excel workbook schema, simulated ExtentReports 5 execution dashboard, Log4j2 structured trace logs, and enterprise resilience hooks.
        </p>
      </div>

      {/* Section 8: Apache POI Excel Matrix */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <h2 className="text-xl font-semibold text-slate-900">
              01. Excel Test Data Structure (TestData.xlsx)
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Generated automatically via TestDataGenerator.java and read as thread-safe Maps by ExcelUtils.java.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() =>
                onNavigateToCode('src/main/java/com/shoppulse/utils/ExcelUtils.java')
              }
              className="text-xs font-medium text-blue-600 hover:text-blue-700 whitespace-nowrap"
            >
              View ExcelUtils.java →
            </button>
            <button
              type="button"
              onClick={() =>
                onNavigateToCode('src/test/java/com/shoppulse/testdata/TestDataProviders.java')
              }
              className="text-xs font-medium text-blue-600 hover:text-blue-700 whitespace-nowrap"
            >
              View TestDataProviders.java →
            </button>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="px-4 py-3 border-b border-slate-200 bg-slate-50 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg w-fit">
              {EXCEL_SHEETS.map((sheet) => {
                const active = sheet.sheetName === activeSheet.sheetName;
                return (
                  <button
                    key={sheet.sheetName}
                    type="button"
                    onClick={() => setActiveSheetName(sheet.sheetName)}
                    className={`px-3 py-1.5 rounded-md text-xs font-mono font-medium transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {sheet.sheetName}
                  </button>
                );
              })}
            </div>
            <span className="text-xs text-slate-600">{activeSheet.purpose}</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/70 text-slate-600">
                  {activeSheet.columns.map((col) => (
                    <th key={col} className="px-4 py-2.5 font-mono font-semibold whitespace-nowrap">
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {activeSheet.rows.map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-50">
                    {activeSheet.columns.map((col) => (
                      <td
                        key={col}
                        className="px-4 py-2.5 font-mono text-slate-800 whitespace-nowrap tabular-nums"
                      >
                        {row[col]}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Section 9 & 10: Extent Reports + Log4j2 Inspector */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <h2 className="text-xl font-semibold text-slate-900">
              02. ExtentReports 5 Dashboard & Log4j2 Trace Preview
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Preview how TestListener, RetryAnalyzer, ScreenshotUtils, and Log4j2 work together during a multi-browser run.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() =>
                onNavigateToCode('src/test/java/com/shoppulse/listeners/TestListener.java')
              }
              className="text-xs font-medium text-blue-600 hover:text-blue-700 whitespace-nowrap"
            >
              View TestListener.java →
            </button>
            <button
              type="button"
              onClick={() => onNavigateToCode('src/test/resources/log4j2.xml')}
              className="text-xs font-medium text-blue-600 hover:text-blue-700 whitespace-nowrap"
            >
              View log4j2.xml →
            </button>
          </div>
        </div>

        {/* Summary KPI Strip */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 grid grid-cols-2 sm:grid-cols-5 gap-4">
          <div>
            <p className="text-xs text-slate-500">Total Executed</p>
            <p className="mt-1 text-xl font-semibold font-mono tabular-nums text-slate-900">
              {extentSummary.total}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Passed</p>
            <p className="mt-1 text-xl font-semibold font-mono tabular-nums text-green-700">
              {extentSummary.passed}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Failed</p>
            <p className="mt-1 text-xl font-semibold font-mono tabular-nums text-red-700">
              {extentSummary.failed}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Auto-Retried</p>
            <p className="mt-1 text-xl font-semibold font-mono tabular-nums text-amber-700">
              {extentSummary.retried}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Pass Rate</p>
            <p className="mt-1 text-xl font-semibold font-mono tabular-nums text-slate-900">
              {extentSummary.passRate}%
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="p-3 border-b border-slate-200 bg-slate-50 flex flex-wrap items-center gap-1">
              {(['ALL', 'PASS', 'RETRY_PASS', 'FAIL'] as const).map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setStatusFilter(status)}
                  className={`px-2.5 py-1 rounded-md text-xs font-medium whitespace-nowrap ${
                    statusFilter === status
                      ? 'bg-white text-slate-900 shadow-sm border border-slate-200'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {status === 'RETRY_PASS' ? 'Retried Pass' : status}
                </button>
              ))}
            </div>

            <div className="divide-y divide-slate-200">
              {filteredRecords.map((rec) => {
                const active = rec.id === selectedRecord.id;
                return (
                  <button
                    key={rec.id}
                    type="button"
                    onClick={() => setSelectedTestId(rec.id)}
                    className={`w-full text-left p-4 transition-colors ${
                      active ? 'bg-blue-50' : 'bg-white hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-slate-900 truncate">
                        {rec.testClass}
                      </span>
                      <span className={`text-xs font-mono shrink-0 ${statusTextClass(rec.status)}`}>
                        {rec.status}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs font-mono text-slate-600 truncate">
                      {rec.methodName}
                    </p>
                    <p className="mt-1 text-xs text-slate-500 font-mono tabular-nums">
                      {rec.browser} · {(rec.durationMs / 1000).toFixed(2)}s · Retries: {rec.retries}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-5">
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-200">
              <div>
                <p className="text-xs font-mono text-slate-500">
                  {selectedRecord.suite} · {selectedRecord.browser}
                </p>
                <h3 className="mt-1 text-base font-semibold text-slate-900 font-mono">
                  {selectedRecord.testClass} :: {selectedRecord.methodName}
                </h3>
              </div>
              <span className={`text-xs font-mono ${statusTextClass(selectedRecord.status)}`}>
                {selectedRecord.status}
              </span>
            </div>

            {selectedRecord.failureReason && (
              <div className="p-4 rounded-lg bg-red-50 border border-red-200 text-xs text-red-900 space-y-1.5">
                <p className="font-semibold">Failure Exception & Evidence</p>
                <p className="font-mono break-words">{selectedRecord.failureReason}</p>
                {selectedRecord.screenshotFile && (
                  <p className="font-mono text-red-700 pt-1">
                    Screenshot Attached (Base64 + PNG): {selectedRecord.screenshotFile}
                  </p>
                )}
              </div>
            )}

            <div>
              <h4 className="text-xs font-semibold text-slate-500">
                ExtentTest Step Timeline
              </h4>
              <ol className="mt-2 space-y-1.5 text-sm text-slate-700">
                {selectedRecord.steps.map((step, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="font-mono text-xs text-slate-400 tabular-nums mt-0.5">
                      0{i + 1}.
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div>
              <h4 className="text-xs font-semibold text-slate-500">
                Log4j2 Rolling Log Output (logs/shoppulse-automation.log)
              </h4>
              <pre className="mt-2 p-3 rounded-lg bg-slate-900 text-slate-100 text-xs font-mono overflow-x-auto leading-relaxed">
                {selectedRecord.logOutput.join('\n')}
              </pre>
            </div>
          </div>
        </div>
      </section>

      {/* Section 16: Advanced Enterprise Features */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-slate-900">
          03. Advanced Framework Capabilities Reference
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              title: 'Cross-Browser Parallel Grid',
              file: 'crossbrowser.xml',
              summary:
                'Executes Chrome, Firefox, and Edge simultaneously using parallel="tests" thread-count="3" and ThreadLocal<WebDriver>.',
            },
            {
              title: 'Automatic Retry on Flakiness',
              file: 'src/test/java/com/shoppulse/listeners/RetryAnalyzer.java',
              summary:
                'IAnnotationTransformer dynamically attaches RetryAnalyzer globally so transient DOM/network blips auto-retry up to max.retry.count.',
            },
            {
              title: 'Base64 Failure Screenshots',
              file: 'src/main/java/com/shoppulse/utils/ScreenshotUtils.java',
              summary:
                'Saves PNG captures to screenshots/ AND embeds Base64 images directly into Extent HTML so emailed/Jenkins reports never show broken links.',
            },
            {
              title: 'Zero-Sleep Explicit & Fluent Waits',
              file: 'src/main/java/com/shoppulse/utils/WaitUtils.java',
              summary:
                'Ignores StaleElementReferenceException & NoSuchElementException while waiting deterministically for visibility, clickability, and URL state.',
            },
            {
              title: 'CLI Environment Overrides',
              file: 'src/main/java/com/shoppulse/utils/ConfigReader.java',
              summary:
                'JVM -D flags (-Dbrowser=firefox -Dheadless=true) override config.properties seamlessly for CI/CD pipelines.',
            },
            {
              title: 'Automated SMTP Email Reports',
              file: 'src/main/java/com/shoppulse/utils/EmailReportUtils.java',
              summary:
                'Uses Jakarta Mail with environment-injected SMTP_USER/SMTP_PASS secrets to send pass/fail counts and the Extent HTML file upon suite finish.',
            },
          ].map((feat) => (
            <div
              key={feat.title}
              className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between"
            >
              <div>
                <h3 className="text-base font-semibold text-slate-900">
                  {feat.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {feat.summary}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigateToCode(feat.file)}
                className="mt-4 text-left text-xs font-medium text-blue-600 hover:text-blue-700"
              >
                Open implementation →
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
