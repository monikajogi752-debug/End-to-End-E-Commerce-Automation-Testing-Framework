export type WorkspaceSection =
  | 'overview'
  | 'code'
  | 'data-reports'
  | 'cicd-git'
  | 'interview'
  | 'resume-docs';

export type CodeLayer =
  | 'Build & Config'
  | 'Base & Factory'
  | 'Utilities'
  | 'Page Objects'
  | 'Listeners & Data'
  | 'Test Suites'
  | 'CI/CD & Docs';

export interface ProjectFile {
  path: string;
  name: string;
  layer: CodeLayer;
  language: 'java' | 'xml' | 'properties' | 'groovy' | 'markdown' | 'gitignore';
  summary: string;
  content: string;
}

export type QuestionCategory = 'Selenium' | 'TestNG' | 'Framework' | 'Scenario';

export interface InterviewQuestion {
  id: string;
  category: QuestionCategory;
  topic: string;
  difficulty: 'Core' | 'Intermediate' | 'Senior';
  question: string;
  answer: string;
}

export interface ECommerceModule {
  id: string;
  name: string;
  pageClass: string;
  testClass: string;
  objective: string;
  keyLocators: string[];
  assertions: string[];
  negativeCases: string[];
}

export interface ArchitectureLayer {
  id: string;
  title: string;
  packagePath: string;
  responsibility: string;
  components: string[];
  patternsUsed: string[];
}

export interface ExcelSheetData {
  sheetName: string;
  purpose: string;
  columns: string[];
  rows: Record<string, string>[];
}

export interface ExtentTestRecord {
  id: string;
  suite: string;
  testClass: string;
  methodName: string;
  browser: 'Chrome' | 'Firefox' | 'Edge';
  status: 'PASS' | 'FAIL' | 'RETRY_PASS';
  durationMs: number;
  retries: number;
  steps: string[];
  logOutput: string[];
  failureReason?: string;
  screenshotFile?: string;
}

export interface ResumeProfile {
  candidateName: string;
  roleTitle: string;
  companyOrProgram: string;
  duration: string;
  targetAppName: string;
  testCaseCount: string;
  regressionReduction: string;
}
