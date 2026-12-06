import { useMemo, useState } from 'react';
import { Check, Copy, Download, Search } from 'lucide-react';
import { CodeLayer, ProjectFile } from '../types/framework';
import { filterProjectFiles } from '../utils/frameworkHelpers';

interface SourceCodeSectionProps {
  files: ProjectFile[];
  selectedPath: string;
  onSelectPath: (path: string) => void;
  onDownloadAllZip: () => void;
}

const LAYER_TABS: (CodeLayer | 'All')[] = [
  'All',
  'Build & Config',
  'Base & Factory',
  'Utilities',
  'Page Objects',
  'Listeners & Data',
  'Test Suites',
  'CI/CD & Docs',
];

export function SourceCodeSection({
  files,
  selectedPath,
  onSelectPath,
  onDownloadAllZip,
}: SourceCodeSectionProps) {
  const [activeLayer, setActiveLayer] = useState<CodeLayer | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedPath, setCopiedPath] = useState<string | null>(null);

  const filteredFiles = useMemo(
    () => filterProjectFiles(files, activeLayer, searchQuery),
    [files, activeLayer, searchQuery],
  );

  const activeFile = useMemo(() => {
    const exact = files.find((f) => f.path === selectedPath);
    if (exact) return exact;
    return filteredFiles[0] ?? files[0];
  }, [files, filteredFiles, selectedPath]);

  const lines = useMemo(() => activeFile.content.split('\n'), [activeFile]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeFile.content);
      setCopiedPath(activeFile.path);
      setTimeout(() => setCopiedPath(null), 1800);
    } catch {
      // Clipboard blocked in restricted contexts
    }
  };

  const handleDownloadSingleFile = () => {
    const blob = new Blob([activeFile.content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = activeFile.name;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">
            Complete Runnable Java Source & Maven Project
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Browse all {files.length} production files across POM pages, ThreadLocal DriverFactory, Apache POI, Listeners, TestNG suites, and Jenkinsfile.
          </p>
        </div>
        <button
          type="button"
          onClick={onDownloadAllZip}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium bg-slate-900 text-white hover:bg-slate-800 whitespace-nowrap shrink-0"
        >
          <Download className="w-4 h-4" aria-hidden="true" />
          <span>Download All {files.length} Files (.zip)</span>
        </button>
      </div>

      {/* Filter Bar */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md">
            <label htmlFor="source-file-search" className="sr-only">
              Search project files
            </label>
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="source-file-search"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter by filename, package, or summary..."
              className="w-full pl-9 pr-3 py-2 text-sm border border-slate-300 rounded-lg bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600"
            />
          </div>
          <p className="text-xs text-slate-500 font-mono tabular-nums">
            Showing {filteredFiles.length} of {files.length} files
          </p>
        </div>

        <div className="flex flex-wrap gap-1 p-1 bg-slate-100 rounded-lg">
          {LAYER_TABS.map((layer) => {
            const active = activeLayer === layer;
            return (
              <button
                key={layer}
                type="button"
                onClick={() => setActiveLayer(layer)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition-colors ${
                  active
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {layer}
              </button>
            );
          })}
        </div>
      </div>

      {/* Split Explorer & Code Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-4 bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="px-4 py-3 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-700">Project Explorer</span>
            <span className="text-xs font-mono text-slate-500 tabular-nums">
              {filteredFiles.length} files
            </span>
          </div>

          {filteredFiles.length === 0 ? (
            <div className="p-6 text-center space-y-3">
              <p className="text-sm text-slate-600">
                No source files match "{searchQuery}".
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setActiveLayer('All');
                }}
                className="px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-300 text-slate-700 hover:bg-slate-50"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="max-h-[640px] overflow-y-auto divide-y divide-slate-100">
              {filteredFiles.map((file) => {
                const isSelected = file.path === activeFile.path;
                return (
                  <button
                    key={file.path}
                    type="button"
                    onClick={() => onSelectPath(file.path)}
                    className={`w-full text-left px-4 py-3 transition-colors ${
                      isSelected
                        ? 'bg-blue-50 text-blue-800'
                        : 'bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <p className="text-sm font-mono font-medium truncate">
                      {file.name}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500 truncate">
                      {file.layer} · {file.path}
                    </p>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-sm font-mono font-semibold text-slate-900 truncate">
                {activeFile.path}
              </p>
              <p className="mt-1 text-xs text-slate-600">{activeFile.summary}</p>
              <p className="mt-1 text-xs text-slate-500 font-mono tabular-nums">
                {activeFile.layer} · {activeFile.language.toUpperCase()} · {lines.length} lines
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 whitespace-nowrap"
              >
                {copiedPath === activeFile.path ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-green-600" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy Code</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={handleDownloadSingleFile}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Download File</span>
              </button>
            </div>
          </div>

          <div className="bg-slate-900 text-slate-100 overflow-x-auto max-h-[640px] overflow-y-auto">
            <table className="w-full border-collapse text-xs font-mono leading-relaxed">
              <tbody>
                {lines.map((line, index) => (
                  <tr key={index} className="hover:bg-slate-800/60">
                    <td className="select-none w-12 px-3 py-0.5 text-right text-slate-500 tabular-nums border-r border-slate-800 align-top">
                      {index + 1}
                    </td>
                    <td className="px-4 py-0.5 whitespace-pre text-slate-100">
                      {line.length === 0 ? ' ' : line}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
