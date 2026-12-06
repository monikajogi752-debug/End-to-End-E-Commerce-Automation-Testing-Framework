import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import {
  ARCHITECTURE_LAYERS,
  ECOMMERCE_MODULES,
  PROJECT_OVERVIEW_DATA,
} from '../data/frameworkDocs';
import { ProjectFile, WorkspaceSection } from '../types/framework';

interface OverviewSectionProps {
  files: ProjectFile[];
  onNavigateToCode: (filePath?: string) => void;
  onNavigateSection: (section: WorkspaceSection) => void;
}

export function OverviewSection({
  files,
  onNavigateToCode,
  onNavigateSection,
}: OverviewSectionProps) {
  const [selectedLayerId, setSelectedLayerId] = useState<string>(
    ARCHITECTURE_LAYERS[0].id,
  );
  const [selectedModuleId, setSelectedModuleId] = useState<string>(
    ECOMMERCE_MODULES[0].id,
  );

  const activeLayer =
    ARCHITECTURE_LAYERS.find((l) => l.id === selectedLayerId) ??
    ARCHITECTURE_LAYERS[0];
  const activeModule =
    ECOMMERCE_MODULES.find((m) => m.id === selectedModuleId) ??
    ECOMMERCE_MODULES[0];

  const handleOpenPageFile = (pageClass: string) => {
    const match = files.find((f) => f.name === pageClass);
    onNavigateToCode(match?.path);
  };

  return (
    <div className="space-y-10">
      {/* Hero / Project Summary */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
        <p className="text-xs font-medium text-blue-600">
          Java 17 · Selenium WebDriver 4 · TestNG · Maven · Page Object Model
        </p>
        <h1 className="mt-2 text-xl sm:text-3xl font-semibold tracking-tight text-slate-900 max-w-3xl text-balance">
          End-to-End E-Commerce Automation Testing Framework
        </h1>
        <p className="mt-3 text-base text-slate-600 leading-relaxed max-w-3xl">
          {PROJECT_OVERVIEW_DATA.objective}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigateToCode('pom.xml')}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium bg-slate-900 text-white hover:bg-slate-800 transition-colors whitespace-nowrap"
          >
            <span>Inspect Java Source</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onNavigateSection('interview')}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap"
          >
            <span>Study 100 Interview Q&As</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigateSection('resume-docs')}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap"
          >
            <span>Generate ATS Resume Bullets</span>
          </button>
        </div>

        {/* Full-width KPI strip below hero */}
        <div className="mt-8 pt-6 border-t border-slate-200 grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <p className="text-xs text-slate-500">E-Commerce Modules</p>
            <p className="mt-1 text-2xl font-semibold text-slate-900 font-mono tabular-nums">
              9
            </p>
            <p className="mt-0.5 text-xs text-slate-500">Registration to Logout</p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Runnable Project Files</p>
            <p className="mt-1 text-2xl font-semibold text-slate-900 font-mono tabular-nums">
              {files.length}
            </p>
            <p className="mt-0.5 text-xs text-slate-500">Java, XML, Jenkinsfile</p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Cross-Browser Targets</p>
            <p className="mt-1 text-2xl font-semibold text-slate-900 font-mono tabular-nums">
              3
            </p>
            <p className="mt-0.5 text-xs text-slate-500">Chrome · Firefox · Edge</p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Interview Prep Bank</p>
            <p className="mt-1 text-2xl font-semibold text-slate-900 font-mono tabular-nums">
              100
            </p>
            <p className="mt-0.5 text-xs text-slate-500">Verified senior answers</p>
          </div>
        </div>
      </section>

      {/* Section 1: Scope & Requirements */}
      <section className="space-y-4">
        <div>
          <h2 className="text-xl font-semibold text-slate-900">
            01. Project Scope & Engineering Requirements
          </h2>
          <p className="mt-1 text-sm text-slate-600 max-w-3xl">
            {PROJECT_OVERVIEW_DATA.scope}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <h3 className="text-base font-semibold text-slate-900">
              Business Requirements
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              {PROJECT_OVERVIEW_DATA.businessRequirements.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <h3 className="text-base font-semibold text-slate-900">
              Functional Requirements
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              {PROJECT_OVERVIEW_DATA.functionalRequirements.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <h3 className="text-base font-semibold text-slate-900">
              Non-Functional Requirements
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              {PROJECT_OVERVIEW_DATA.nonFunctionalRequirements.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Section 2: Interactive Architecture Diagram */}
      <section className="space-y-4">
        <div>
          <h2 className="text-xl font-semibold text-slate-900">
            02. Framework Architecture & Layer Inspection
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Select any architectural tier to inspect its Maven package path, design patterns, and classes.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-5 flex flex-col gap-2">
            {ARCHITECTURE_LAYERS.map((layer, index) => {
              const isSelected = layer.id === activeLayer.id;
              return (
                <button
                  key={layer.id}
                  type="button"
                  onClick={() => setSelectedLayerId(layer.id)}
                  className={`w-full text-left p-4 rounded-xl border transition-colors duration-150 ${
                    isSelected
                      ? 'bg-blue-50 border-blue-600 text-slate-900'
                      : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold">
                      0{index + 1}. {layer.title}
                    </span>
                    <span className="text-xs font-mono text-slate-500 truncate">
                      {layer.components.length} units
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-mono text-slate-500 truncate">
                    {layer.packagePath}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between">
            <div>
              <p className="text-xs font-mono text-blue-600">
                {activeLayer.packagePath}
              </p>
              <h3 className="mt-1 text-lg font-semibold text-slate-900">
                {activeLayer.title}
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                {activeLayer.responsibility}
              </p>

              <div className="mt-6 pt-5 border-t border-slate-200">
                <h4 className="text-xs font-semibold text-slate-500">
                  Design Patterns Applied
                </h4>
                <p className="mt-2 text-sm text-slate-800">
                  {activeLayer.patternsUsed.join(' · ')}
                </p>
              </div>

              <div className="mt-5 pt-5 border-t border-slate-200">
                <h4 className="text-xs font-semibold text-slate-500">
                  Layer Components
                </h4>
                <ul className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm font-mono text-slate-700">
                  {activeLayer.components.map((comp) => (
                    <li key={comp} className="truncate">
                      {comp}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-200 flex items-center justify-between gap-4">
              <span className="text-xs text-slate-500">
                Strict separation between test intent and UI locators
              </span>
              <button
                type="button"
                onClick={() => onNavigateToCode()}
                className="text-sm font-medium text-blue-600 hover:text-blue-700 whitespace-nowrap"
              >
                Open in Source Explorer →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: 9 Web Application Modules */}
      <section className="space-y-4">
        <div>
          <h2 className="text-xl font-semibold text-slate-900">
            03. E-Commerce Application Modules Covered
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            All 9 end-to-end storefront workflows mapped to dedicated Page Objects, locators, assertions, and negative cases.
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="p-2 border-b border-slate-200 bg-slate-50 flex flex-wrap gap-1">
            {ECOMMERCE_MODULES.map((mod) => {
              const selected = mod.id === activeModule.id;
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => setSelectedModuleId(mod.id)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition-colors ${
                    selected
                      ? 'bg-white text-slate-900 shadow-sm border border-slate-200'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {mod.name}
                </button>
              );
            })}
          </div>

          <div className="p-6 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-semibold text-slate-900">
                  {activeModule.name}
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  {activeModule.objective}
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleOpenPageFile(activeModule.pageClass)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium bg-slate-900 text-white hover:bg-slate-800 whitespace-nowrap shrink-0"
              >
                <span>View {activeModule.pageClass}</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t border-slate-200">
              <div>
                <h4 className="text-xs font-semibold text-slate-500">
                  Primary Locators
                </h4>
                <ul className="mt-2 space-y-1.5 text-xs font-mono text-slate-700">
                  {activeModule.keyLocators.map((loc) => (
                    <li key={loc} className="truncate" title={loc}>
                      {loc}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-semibold text-slate-500">
                  TestNG Assertions
                </h4>
                <ul className="mt-2 space-y-1.5 text-sm text-slate-700">
                  {activeModule.assertions.map((a) => (
                    <li key={a}>· {a}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-semibold text-slate-500">
                  Negative Coverage
                </h4>
                <ul className="mt-2 space-y-1.5 text-sm text-slate-700">
                  {activeModule.negativeCases.map((n) => (
                    <li key={n}>· {n}</li>
                  ))}
                </ul>
                <p className="mt-3 text-xs text-slate-500 font-mono">
                  Test Class: {activeModule.testClass}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Folder Structure */}
      <section className="bg-white border border-slate-200 rounded-xl p-6">
        <h2 className="text-lg font-semibold text-slate-900">
          04. Maven Project Directory Structure
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Standard Maven layout separating reusable framework components under src/main/java from TestNG suites and resources under src/test.
        </p>
        <pre className="mt-4 p-4 rounded-lg bg-slate-900 text-slate-100 text-xs font-mono overflow-x-auto leading-relaxed">
{`shoppulse-ecommerce-automation/
├── pom.xml                                        # Dependencies & Surefire / Compiler plugins
├── testng.xml                                     # Primary parallel regression suite
├── crossbrowser.xml                               # Chrome, Firefox & Edge cross-browser suite
├── Jenkinsfile                                    # Parameterized CI/CD pipeline
├── .gitignore
├── README.md
└── src/
    ├── main/java/com/shoppulse/
    │   ├── factory/DriverFactory.java             # ThreadLocal<WebDriver> (Chrome/Firefox/Edge)
    │   ├── pages/
    │   │   ├── BasePage.java                      # PageFactory & explicit wait wrappers
    │   │   ├── HeaderComponent.java               # Search, cart badge, account menu, logout
    │   │   ├── RegisterPage.java                  # Module 01: User Registration
    │   │   ├── LoginPage.java                     # Module 02 & 09: Login & Post-Logout
    │   │   ├── SearchResultsPage.java             # Module 03: Search, Filter & Sort
    │   │   ├── ProductDetailsPage.java            # Module 04 & 05: PDP & Add to Cart
    │   │   ├── CartPage.java                      # Module 06: Update Quantity, Promo & Remove
    │   │   ├── CheckoutPage.java                  # Module 07: Shipping, Delivery & Payment
    │   │   └── OrderConfirmationPage.java         # Module 08: Order Reference & Total Check
    │   └── utils/
    │       ├── ConfigReader.java                  # Properties + -D CLI override loader
    │       ├── WaitUtils.java                     # Explicit & Fluent wait conditions
    │       ├── ExcelUtils.java                    # Apache POI .xlsx Read & Synchronized Write
    │       ├── ScreenshotUtils.java               # Disk PNG & Base64 screenshot capture
    │       ├── ExtentReportManager.java           # ThreadLocal<ExtentTest> Spark reporter
    │       ├── EmailReportUtils.java              # Jakarta Mail post-suite report dispatch
    │       └── LoggerUtils.java                   # Log4j2 factory wrapper
    └── test/
        ├── java/com/shoppulse/
        │   ├── base/BaseTest.java                 # @BeforeMethod / @AfterMethod lifecycle
        │   ├── listeners/
        │   │   ├── TestListener.java              # Extent + Failure Screenshots + Email trigger
        │   │   ├── RetryAnalyzer.java             # IRetryAnalyzer for transient failures
        │   │   └── AnnotationTransformer.java     # Global retry binding
        │   ├── testdata/TestDataProviders.java    # Excel & UUID @DataProvider methods
        │   ├── utils/TestDataGenerator.java       # Generates TestData.xlsx via Apache POI
        │   └── tests/
        │       ├── RegistrationTest.java
        │       ├── LoginTest.java
        │       ├── ProductSearchAndDetailsTest.java
        │       ├── CartManagementTest.java
        │       └── EndToEndCheckoutTest.java
        └── resources/
            ├── config.properties
            ├── log4j2.xml
            └── testdata/TestData.xlsx`}
        </pre>
      </section>
    </div>
  );
}
