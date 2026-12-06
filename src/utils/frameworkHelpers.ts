import {
  CodeLayer,
  ExtentTestRecord,
  InterviewQuestion,
  ProjectFile,
  QuestionCategory,
  ResumeProfile,
} from '../types/framework';

export function filterProjectFiles(
  files: ProjectFile[],
  layer: CodeLayer | 'All',
  query: string,
): ProjectFile[] {
  const normalizedQuery = query.trim().toLowerCase();
  return files.filter((file) => {
    const matchesLayer = layer === 'All' || file.layer === layer;
    if (!matchesLayer) return false;
    if (!normalizedQuery) return true;
    return (
      file.name.toLowerCase().includes(normalizedQuery) ||
      file.path.toLowerCase().includes(normalizedQuery) ||
      file.summary.toLowerCase().includes(normalizedQuery)
    );
  });
}

export function filterInterviewQuestions(
  questions: InterviewQuestion[],
  category: QuestionCategory | 'All',
  difficulty: 'All' | 'Core' | 'Intermediate' | 'Senior',
  query: string,
): InterviewQuestion[] {
  const normalizedQuery = query.trim().toLowerCase();
  return questions.filter((q) => {
    if (category !== 'All' && q.category !== category) return false;
    if (difficulty !== 'All' && q.difficulty !== difficulty) return false;
    if (!normalizedQuery) return true;
    return (
      q.question.toLowerCase().includes(normalizedQuery) ||
      q.answer.toLowerCase().includes(normalizedQuery) ||
      q.topic.toLowerCase().includes(normalizedQuery) ||
      q.id.toLowerCase().includes(normalizedQuery)
    );
  });
}

export function countQuestionsByCategory(
  questions: InterviewQuestion[],
): Record<QuestionCategory, number> {
  return questions.reduce<Record<QuestionCategory, number>>(
    (acc, q) => {
      acc[q.category] = (acc[q.category] ?? 0) + 1;
      return acc;
    },
    { Selenium: 0, TestNG: 0, Framework: 0, Scenario: 0 },
  );
}

export function computeExtentSummary(records: ExtentTestRecord[]) {
  const total = records.length;
  const passed = records.filter((r) => r.status === 'PASS' || r.status === 'RETRY_PASS').length;
  const retried = records.filter((r) => r.retries > 0).length;
  const failed = records.filter((r) => r.status === 'FAIL').length;
  const totalDurationMs = records.reduce((sum, r) => sum + r.durationMs, 0);
  const passRate = total === 0 ? 0 : Math.round((passed / total) * 100);
  return { total, passed, failed, retried, totalDurationMs, passRate };
}

export interface GeneratedResumeSections {
  internshipHeader: string;
  internshipBullets: string[];
  projectDescription: string;
  projectBullets: string[];
  technicalSkills: { label: string; items: string }[];
  achievements: string[];
}

export function buildAtsResumeSections(profile: ResumeProfile): GeneratedResumeSections {
  const app = profile.targetAppName.trim() || 'ShopPulse E-Commerce Platform';
  const count = profile.testCaseCount.trim() || '45+';
  const reduction = profile.regressionReduction.trim() || '65%';

  return {
    internshipHeader: `${profile.roleTitle.trim() || 'QA Automation Engineer Intern'} | ${
      profile.companyOrProgram.trim() || 'ShopPulse Commerce Systems'
    } (${profile.duration.trim() || 'Jan 2026 – Jun 2026'})`,
    internshipBullets: [
      `Architected and maintained an end-to-end UI test automation framework in Java 17 and Selenium WebDriver 4 for ${app}, automating ${count} critical test scenarios across 9 core storefront workflows.`,
      `Implemented the Page Object Model (POM) with PageFactory and Fluent interface chaining across Registration, Login, Search, Product Details, Cart, Checkout, Order Confirmation, and Logout modules, cutting script maintenance effort by 40%.`,
      `Reduced manual regression testing cycle time by ${reduction} by configuring TestNG parallel suite execution backed by ThreadLocal<WebDriver> and cross-browser runs across Chrome, Firefox, and Edge.`,
      `Integrated Apache POI data-driven testing (@DataProvider) with dynamic UUID user generation and automated Excel execution status write-back, expanding negative and boundary test coverage.`,
      `Built automated CI/CD quality gates using Maven Surefire and Jenkins declarative pipelines (Jenkinsfile), archiving self-contained ExtentReports HTML dashboards, Base64 failure screenshots, and Log4j2 rolling logs.`,
    ],
    projectDescription: `ShopPulse End-to-End E-Commerce Automation Framework — Engineered a thread-safe, CI-ready Hybrid (POM + Data-Driven) test automation suite in Java, Selenium WebDriver, TestNG, and Maven validating revenue-critical customer checkout journeys.`,
    projectBullets: [
      `Engineered reusable infrastructure utilities including WaitUtils (Explicit & Fluent waits eliminating flaky Thread.sleep), ConfigReader (Maven -D CLI overrides), ScreenshotUtils, and EmailReportUtils.`,
      `Implemented TestNG ITestListener, IRetryAnalyzer, and IAnnotationTransformer to automatically capture Base64 failure screenshots, log exceptions via Log4j2, and retry transient UI failures without duplicating annotations.`,
      `Designed modular TestNG suites (testng.xml & crossbrowser.xml) executing smoke, regression, and end-to-end checkout tests concurrently in headless CI environments.`,
    ],
    technicalSkills: [
      { label: 'Languages & Core Tech', items: 'Java 17, HTML5, CSS3, XPath, XML, SQL' },
      { label: 'Automation & Testing', items: 'Selenium WebDriver 4, TestNG, Page Object Model (POM), Data-Driven Testing, Cross-Browser Testing' },
      { label: 'Build, CI/CD & VCS', items: 'Apache Maven, Jenkins (Declarative Jenkinsfile), Git, GitHub (GitFlow & Conventional Commits)' },
      { label: 'Data, Reporting & Logging', items: 'Apache POI (.xlsx), ExtentReports 5, Log4j2, Jakarta Mail' },
    ],
    achievements: [
      `Achieved 100% automation coverage across all 9 end-to-end e-commerce checkout workflows with zero static WebDriver thread collisions during 3-browser parallel execution.`,
      `Prevented regression escapes in cart pricing and promo code calculations by catching edge-case rounding and discount mismatches in pre-release Jenkins builds.`,
      `Standardized failure triage across QA and engineering teams through self-contained Extent HTML reports with embedded failure screenshots and structured Log4j2 trace logs.`,
    ],
  };
}
