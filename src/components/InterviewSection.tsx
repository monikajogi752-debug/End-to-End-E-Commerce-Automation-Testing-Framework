import { useMemo, useState } from 'react';
import { Check, ChevronDown, ChevronRight, Search } from 'lucide-react';
import { InterviewQuestion, QuestionCategory } from '../types/framework';
import {
  countQuestionsByCategory,
  filterInterviewQuestions,
} from '../utils/frameworkHelpers';

interface InterviewSectionProps {
  questions: InterviewQuestion[];
  reviewedIds: string[];
  onToggleReviewed: (id: string) => void;
}

const CATEGORY_TABS: (QuestionCategory | 'All')[] = [
  'All',
  'Selenium',
  'TestNG',
  'Framework',
  'Scenario',
];

export function InterviewSection({
  questions,
  reviewedIds,
  onToggleReviewed,
}: InterviewSectionProps) {
  const [category, setCategory] = useState<QuestionCategory | 'All'>('All');
  const [difficulty, setDifficulty] = useState<'All' | 'Core' | 'Intermediate' | 'Senior'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    'SE-01': true,
  });

  const counts = useMemo(() => countQuestionsByCategory(questions), [questions]);

  const filtered = useMemo(
    () => filterInterviewQuestions(questions, category, difficulty, searchQuery),
    [questions, category, difficulty, searchQuery],
  );

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const expandVisible = () => {
    const next: Record<string, boolean> = { ...expandedIds };
    for (const q of filtered) {
      next[q.id] = true;
    }
    setExpandedIds(next);
  };

  const collapseVisible = () => {
    const next: Record<string, boolean> = { ...expandedIds };
    for (const q of filtered) {
      next[q.id] = false;
    }
    setExpandedIds(next);
  };

  const reviewedSet = useMemo(() => new Set(reviewedIds), [reviewedIds]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">
            QA Automation Interview Preparation Bank (100 Q&As)
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            30 Selenium · 30 TestNG · 20 Framework Architecture · 20 Real-World Scenario questions with senior-level sample answers.
          </p>
        </div>
        <div className="text-xs font-mono text-slate-600 tabular-nums shrink-0">
          Reviewed: <span className="font-semibold text-slate-900">{reviewedIds.length}/{questions.length}</span>
        </div>
      </div>

      {/* Category Summary Strip */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div>
          <p className="text-xs text-slate-500">Selenium WebDriver</p>
          <p className="mt-1 text-lg font-semibold font-mono tabular-nums text-slate-900">
            {counts.Selenium} questions
          </p>
        </div>
        <div>
          <p className="text-xs text-slate-500">TestNG Framework</p>
          <p className="mt-1 text-lg font-semibold font-mono tabular-nums text-slate-900">
            {counts.TestNG} questions
          </p>
        </div>
        <div>
          <p className="text-xs text-slate-500">Framework Design</p>
          <p className="mt-1 text-lg font-semibold font-mono tabular-nums text-slate-900">
            {counts.Framework} questions
          </p>
        </div>
        <div>
          <p className="text-xs text-slate-500">Scenario-Based</p>
          <p className="mt-1 text-lg font-semibold font-mono tabular-nums text-slate-900">
            {counts.Scenario} questions
          </p>
        </div>
      </div>

      {/* Filter Controls */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-lg">
            <label htmlFor="interview-search" className="sr-only">
              Search interview questions
            </label>
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="interview-search"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search questions, answers, or topics (e.g. DataProvider, StaleElement)..."
              className="w-full pl-9 pr-3 py-2 text-sm border border-slate-300 rounded-lg bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <label htmlFor="difficulty-filter" className="text-xs font-medium text-slate-600">
              Level:
            </label>
            <select
              id="difficulty-filter"
              value={difficulty}
              onChange={(e) =>
                setDifficulty(e.target.value as 'All' | 'Core' | 'Intermediate' | 'Senior')
              }
              className="px-3 py-1.5 text-xs border border-slate-300 rounded-lg bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-600"
            >
              <option value="All">All Levels</option>
              <option value="Core">Core</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Senior">Senior</option>
            </select>

            <button
              type="button"
              onClick={expandVisible}
              className="px-3 py-1.5 text-xs font-medium border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-50 whitespace-nowrap"
            >
              Expand All
            </button>
            <button
              type="button"
              onClick={collapseVisible}
              className="px-3 py-1.5 text-xs font-medium border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-50 whitespace-nowrap"
            >
              Collapse All
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1 p-1 bg-slate-100 rounded-lg">
            {CATEGORY_TABS.map((cat) => {
              const active = category === cat;
              const label =
                cat === 'All'
                  ? `All (${questions.length})`
                  : `${cat} (${counts[cat]})`;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition-colors tabular-nums ${
                    active
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <span className="text-xs font-mono text-slate-500 tabular-nums">
            Showing {filtered.length} questions
          </span>
        </div>
      </div>

      {/* Questions List */}
      {filtered.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-8 text-center space-y-3">
          <p className="text-sm text-slate-600">
            No interview questions match your current filters.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory('All');
              setDifficulty('All');
              setSearchQuery('');
            }}
            className="px-3.5 py-2 rounded-lg text-xs font-medium bg-slate-900 text-white hover:bg-slate-800"
          >
            Clear All Filters
          </button>
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
          {filtered.map((q) => {
            const isExpanded = Boolean(expandedIds[q.id]);
            const isReviewed = reviewedSet.has(q.id);
            return (
              <div key={q.id} className="p-4 sm:p-5">
                <div className="flex items-start justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => toggleExpand(q.id)}
                    aria-expanded={isExpanded}
                    className="flex-1 text-left flex items-start gap-3 group focus-visible:outline-2 focus-visible:outline-blue-600 rounded-md"
                  >
                    {isExpanded ? (
                      <ChevronDown className="w-4 h-4 text-slate-500 mt-1 shrink-0" aria-hidden="true" />
                    ) : (
                      <ChevronRight className="w-4 h-4 text-slate-400 mt-1 shrink-0 group-hover:text-slate-700" aria-hidden="true" />
                    )}
                    <div className="min-w-0">
                      <p className="text-xs text-slate-500 font-mono tabular-nums">
                        {q.id} · {q.category} · {q.topic} · {q.difficulty}
                      </p>
                      <h3 className="mt-1 text-sm sm:text-base font-medium text-slate-900 leading-snug">
                        {q.question}
                      </h3>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => onToggleReviewed(q.id)}
                    aria-label={`${isReviewed ? 'Unmark' : 'Mark'} ${q.id} as reviewed`}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border whitespace-nowrap shrink-0 transition-colors ${
                      isReviewed
                        ? 'bg-green-50 border-green-300 text-green-800'
                        : 'bg-white border-slate-300 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{isReviewed ? 'Reviewed' : 'Mark Reviewed'}</span>
                  </button>
                </div>

                {isExpanded && (
                  <div className="mt-3 pl-7 pr-2">
                    <p className="text-sm text-slate-700 leading-relaxed bg-slate-50 border border-slate-200 rounded-lg p-4">
                      {q.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
