import {
  ArchitectureLayer,
  ECommerceModule,
  ExcelSheetData,
  ExtentTestRecord,
  ResumeProfile,
} from '../types/framework';

export const PROJECT_OVERVIEW_DATA = {
  objective:
    'Design and deliver a scalable, maintainable, thread-safe End-to-End UI Test Automation Framework for a multi-module E-Commerce web application using Java 17, Selenium WebDriver 4, TestNG, Maven, and the Page Object Model (POM), engineered to run reliably both locally and inside a Jenkins CI/CD pipeline.',
  scope:
    'Covers full regression and smoke verification across 9 core customer-facing e-commerce workflows—from account onboarding and catalog search through dynamic cart pricing, multi-step checkout, order confirmation, and session termination—with cross-browser support (Chrome, Firefox, Edge), Excel data-driven testing, Extent HTML reporting, Log4j2 auditing, and automatic failure screenshot capture.',
  businessRequirements: [
    'Protect revenue-critical purchase funnels (Search -> PDP -> Cart -> Checkout -> Confirmation) from regression defects before every release.',
    'Reduce manual smoke and regression cycle time by automating repeatable multi-user and cross-browser scenarios.',
    'Provide release managers with human-readable HTML execution dashboards containing failure evidence (screenshots and stack traces).',
    'Support continuous integration triggers via Jenkins on every pull request or nightly scheduled build.',
  ],
  functionalRequirements: [
    'Verify new customer registration with dynamic unique email generation and negative validation checks.',
    'Validate authentication flows across valid, invalid, and empty credential datasets stored in Excel (.xlsx).',
    'Verify product keyword search, category filtering, ascending/descending price sorting, and empty-search states.',
    'Validate Product Detail Page metadata (title, SKU, unit price, stock status, variant selection) and Add-to-Cart synchronization.',
    'Verify Cart quantity updates, subtotal math recalculations, promo code application, and item removal.',
    'Validate Checkout address entry, shipping tier selection, payment submission, order ID generation, and clean Logout.',
  ],
  nonFunctionalRequirements: [
    'Thread Safety: Isolated WebDriver and ExtentTest instances per thread via ThreadLocal for parallel TestNG execution.',
    'Zero Hardcoded Waits: Strict reliance on Explicit and Fluent waits (WaitUtils) rather than brittle Thread.sleep calls.',
    'Environment Portability: Externalized URLs, timeouts, and browser flags in config.properties with Maven -D CLI overrides.',
    'Resilience & Maintainability: Centralized Page Objects and global RetryAnalyzer for transient network/DOM flakiness.',
    'Auditability: Rolling Log4j2 file logs retained for 14 days alongside timestamped PNG failure screenshots.',
  ],
};

export const ARCHITECTURE_LAYERS: ArchitectureLayer[] = [
  {
    id: 'tests',
    title: 'Test Execution & Suite Layer',
    packagePath: 'com.shoppulse.tests / testng.xml',
    responsibility:
      'Houses modular TestNG test classes, Soft/Hard assertions, @DataProvider bindings, and XML suite orchestration for Smoke, Regression, and Cross-Browser parallel execution.',
    components: [
      'RegistrationTest.java',
      'LoginTest.java',
      'ProductSearchAndDetailsTest.java',
      'CartManagementTest.java',
      'EndToEndCheckoutTest.java',
      'testng.xml / crossbrowser.xml',
    ],
    patternsUsed: ['Arrange-Act-Assert', 'Suite Parameterization', 'Group Tagging (@smoke, @e2e)'],
  },
  {
    id: 'pages',
    title: 'Page Object Model (POM) Layer',
    packagePath: 'com.shoppulse.pages',
    responsibility:
      'Encapsulates UI locators and business-facing page actions behind fluent Page Object methods, isolating tests from DOM or CSS selector changes.',
    components: [
      'BasePage.java (PageFactory & Safe Interactions)',
      'HeaderComponent.java',
      'RegisterPage.java & LoginPage.java',
      'SearchResultsPage.java & ProductDetailsPage.java',
      'CartPage.java, CheckoutPage.java & OrderConfirmationPage.java',
    ],
    patternsUsed: ['Page Object Model', 'PageFactory (@FindBy)', 'Fluent Interface Chaining'],
  },
  {
    id: 'base-factory',
    title: 'Base Lifecycle & Driver Factory',
    packagePath: 'com.shoppulse.base / com.shoppulse.factory',
    responsibility:
      'Manages per-method @BeforeMethod / @AfterMethod browser lifecycles and thread-safe Chrome, Firefox, and Edge instantiation with headless CI support.',
    components: ['BaseTest.java', 'DriverFactory.java (ThreadLocal<WebDriver>)'],
    patternsUsed: ['Factory Pattern', 'ThreadLocal Concurrency Isolation', 'Selenium Manager'],
  },
  {
    id: 'listeners-data',
    title: 'Listeners, Retry & Test Data Layer',
    packagePath: 'com.shoppulse.listeners / com.shoppulse.testdata',
    responsibility:
      'Intercepts TestNG execution events to log steps, attach Base64 screenshots on failure, auto-retry flaky tests, and supply Excel/dynamic datasets.',
    components: [
      'TestListener.java (ITestListener)',
      'RetryAnalyzer.java (IRetryAnalyzer)',
      'AnnotationTransformer.java (IAnnotationTransformer)',
      'TestDataProviders.java & TestDataGenerator.java',
    ],
    patternsUsed: ['Observer / Listener Pattern', 'Data-Driven Testing', 'Runtime Annotation Transform'],
  },
  {
    id: 'utilities',
    title: 'Core Infrastructure Utilities',
    packagePath: 'com.shoppulse.utils',
    responsibility:
      'Provides reusable, framework-wide cross-cutting utilities for Explicit/Fluent waits, Apache POI Excel I/O, ExtentReports 5, Log4j2, Properties, Screenshots, and Email.',
    components: [
      'ConfigReader.java',
      'WaitUtils.java',
      'ExcelUtils.java',
      'ScreenshotUtils.java',
      'ExtentReportManager.java',
      'EmailReportUtils.java',
      'LoggerUtils.java',
    ],
    patternsUsed: ['Singleton Config & Reporter', 'Utility Facade', 'Static Helper Methods'],
  },
];

export const ECOMMERCE_MODULES: ECommerceModule[] = [
  {
    id: 'mod-register',
    name: '01. User Registration',
    pageClass: 'RegisterPage.java',
    testClass: 'RegistrationTest.java',
    objective: 'Verify new customer onboarding using dynamically generated unique emails and strict password confirmation rules.',
    keyLocators: ['#reg-firstname', '#reg-email', '#reg-password', '#reg-terms-checkbox', '#reg-submit-btn'],
    assertions: ['Success banner visibility', 'Welcome copy matches customer context'],
    negativeCases: ['Password & Confirm Password mismatch displays inline error banner'],
  },
  {
    id: 'mod-login',
    name: '02. User Login',
    pageClass: 'LoginPage.java',
    testClass: 'LoginTest.java',
    objective: 'Validate customer sign-in against positive and negative credential matrices stored in TestData.xlsx.',
    keyLocators: ['#login-email', '#login-password', '#login-submit-btn', "[data-testid='login-error-alert']"],
    assertions: ['Authenticated header username visible on success', 'Exact error message on invalid credentials'],
    negativeCases: ['Wrong password', 'Unregistered email', 'Blank email required validation'],
  },
  {
    id: 'mod-search',
    name: '03. Product Search',
    pageClass: 'SearchResultsPage.java',
    testClass: 'ProductSearchAndDetailsTest.java',
    objective: 'Verify keyword search accuracy, Low-to-High price sorting, category checkboxes, and zero-result empty states.',
    keyLocators: ['#header-search-input', "[data-testid='product-card-title']", '#sort-dropdown', "[data-testid='empty-search-state']"],
    assertions: ['Result count >= expected minimum', 'Monotonic ascending price list after sort'],
    negativeCases: ['Unmatched SKU search renders empty-search-state without errors'],
  },
  {
    id: 'mod-pdp',
    name: '04. Product Details',
    pageClass: 'ProductDetailsPage.java',
    testClass: 'ProductSearchAndDetailsTest.java',
    objective: 'Validate SKU display, positive pricing, real-time stock status, and variant dropdown selection.',
    keyLocators: ["[data-testid='pdp-title']", "[data-testid='pdp-price']", "[data-testid='pdp-sku']", '#pdp-variant-select'],
    assertions: ['PDP title matches clicked product card', 'Unit price > 0', 'In-stock status verified'],
    negativeCases: ['Missing SKU or out-of-stock guard fails pre-checkout assertion'],
  },
  {
    id: 'mod-add-cart',
    name: '05. Add to Cart',
    pageClass: 'ProductDetailsPage.java',
    testClass: 'CartManagementTest.java',
    objective: 'Ensure selecting a variant and quantity adds items cleanly and updates both confirmation toast and header cart badge.',
    keyLocators: ['#pdp-qty-input', '#pdp-add-to-cart-btn', "[data-testid='added-to-cart-toast']", "[data-testid='cart-badge-count']"],
    assertions: ['Added-to-cart toast displayed', 'Header cart badge increments accurately'],
    negativeCases: ['Zero or negative quantity input prevented prior to cart submission'],
  },
  {
    id: 'mod-update-cart',
    name: '06. Update Cart',
    pageClass: 'CartPage.java',
    testClass: 'CartManagementTest.java',
    objective: 'Verify cart quantity mutations recalculate line subtotals, promo discounts apply, and item removal triggers empty cart state.',
    keyLocators: ["[data-testid='cart-line-item']", "[data-testid='cart-item-qty']", '#promo-code-input', "[data-testid='cart-subtotal']"],
    assertions: ['Subtotal equals unitPrice * updatedQuantity', 'Empty cart banner shown when last item removed'],
    negativeCases: ['Invalid promo code displays feedback without altering subtotal'],
  },
  {
    id: 'mod-checkout',
    name: '07. Checkout Process',
    pageClass: 'CheckoutPage.java',
    testClass: 'EndToEndCheckoutTest.java',
    objective: 'Automate full shipping address form, standard vs. express shipping selection, and payment card entry.',
    keyLocators: ['#shipping-fullname', '#shipping-state', '#delivery-express-radio', '#payment-card-number', '#place-order-btn'],
    assertions: ['Grand total reflects shipping tier', 'Checkout navigates to /order-confirmation'],
    negativeCases: ['Missing required shipping or payment field triggers checkout-validation-error'],
  },
  {
    id: 'mod-confirm',
    name: '08. Order Confirmation',
    pageClass: 'OrderConfirmationPage.java',
    testClass: 'EndToEndCheckoutTest.java',
    objective: 'Verify order confirmation heading, non-empty order reference ID, total paid parity, and Excel result write-back.',
    keyLocators: ["[data-testid='order-confirmation-heading']", "[data-testid='order-reference-id']", "[data-testid='order-total-paid']"],
    assertions: ['Order ID is non-blank', 'Total paid matches Checkout grand total within 0.01'],
    negativeCases: ['Missing order ID fails E2E test and captures failure screenshot'],
  },
  {
    id: 'mod-logout',
    name: '09. Logout & Session Clear',
    pageClass: 'HeaderComponent.java',
    testClass: 'LoginTest.java / EndToEndCheckoutTest.java',
    objective: 'Verify account menu logout terminates authenticated session and redirects safely to the login screen.',
    keyLocators: ['#account-menu-toggle', "[data-testid='nav-logout-btn']", "[data-testid='login-heading']"],
    assertions: ['URL contains /login', 'Login heading displayed after logout'],
    negativeCases: ['Authenticated username indicator no longer rendered post-logout'],
  },
];

export const EXCEL_SHEETS: ExcelSheetData[] = [
  {
    sheetName: 'LoginData',
    purpose: 'Drives positive and negative authentication scenarios in LoginTest via @DataProvider(parallel = true).',
    columns: ['CaseId', 'Email', 'Password', 'ExpectedOutcome', 'ExpectedError'],
    rows: [
      {
        CaseId: 'TC_LOG_01',
        Email: 'customer.valid@shoppulse.example.com',
        Password: 'ShopPass@123',
        ExpectedOutcome: 'SUCCESS',
        ExpectedError: '—',
      },
      {
        CaseId: 'TC_LOG_02',
        Email: 'customer.valid@shoppulse.example.com',
        Password: 'WrongPass!99',
        ExpectedOutcome: 'FAILURE',
        ExpectedError: 'Invalid email or password',
      },
      {
        CaseId: 'TC_LOG_03',
        Email: 'unregistered.user@shoppulse.example.com',
        Password: 'ShopPass@123',
        ExpectedOutcome: 'FAILURE',
        ExpectedError: 'Invalid email or password',
      },
      {
        CaseId: 'TC_LOG_04',
        Email: '(blank)',
        Password: 'ShopPass@123',
        ExpectedOutcome: 'FAILURE',
        ExpectedError: 'Email is required',
      },
    ],
  },
  {
    sheetName: 'SearchData',
    purpose: 'Feeds catalog queries, minimum expected result counts, and target PDP selections in ProductSearchAndDetailsTest.',
    columns: ['CaseId', 'Keyword', 'ExpectedMinResults', 'TargetProduct'],
    rows: [
      {
        CaseId: 'TC_SRCH_01',
        Keyword: 'Wireless Headphones',
        ExpectedMinResults: '2',
        TargetProduct: 'Noise-Canceling Wireless Headphones',
      },
      {
        CaseId: 'TC_SRCH_02',
        Keyword: 'Mechanical Keyboard',
        ExpectedMinResults: '1',
        TargetProduct: 'Tactile Mechanical Keyboard',
      },
      {
        CaseId: 'TC_SRCH_03',
        Keyword: 'NonExistentSkuXYZ999',
        ExpectedMinResults: '0',
        TargetProduct: '(Expect Empty State)',
      },
    ],
  },
  {
    sheetName: 'CheckoutData',
    purpose: 'Supplies end-to-end customer, product, shipping, and test-card datasets plus receives PASS/FAIL write-back from ExcelUtils.',
    columns: ['CaseId', 'Email', 'ProductName', 'InitialQty', 'UpdatedQty', 'PromoCode', 'City', 'ExpressShipping', 'ExecutionResult'],
    rows: [
      {
        CaseId: 'TC_E2E_01',
        Email: 'customer.valid@shoppulse.example.com',
        ProductName: 'Noise-Canceling Wireless Headphones',
        InitialQty: '1',
        UpdatedQty: '2',
        PromoCode: 'SAVE10',
        City: 'San Francisco',
        ExpressShipping: 'true',
        ExecutionResult: 'PASS (ORD-2026-88412)',
      },
    ],
  },
];

export const SAMPLE_EXTENT_RECORDS: ExtentTestRecord[] = [
  {
    id: 'ext-1',
    suite: 'Regression Suite',
    testClass: 'RegistrationTest',
    methodName: 'testValidUserRegistration',
    browser: 'Chrome',
    status: 'PASS',
    durationMs: 4280,
    retries: 0,
    steps: [
      'Initialized ChromeDriver (headless=true) on Thread #24',
      'Navigated to RegisterPage via HeaderComponent',
      'Filled dynamic user email aarav.mehta.9f3a21c0@shoppulse-qa.example.com',
      'Verified registration-success-banner contains "Welcome"',
    ],
    logOutput: [
      '2026-12-06 09:14:02.114 [TestNG-tests-1] INFO  DriverFactory - Initializing WebDriver | browser=chrome | headless=true | thread=24',
      '2026-12-06 09:14:04.580 [TestNG-tests-1] INFO  RegisterPage - Entered text into First Name, Last Name, Email, Phone Number',
      '2026-12-06 09:14:06.394 [TestNG-tests-1] INFO  TestListener - PASSED TEST: testValidUserRegistration',
    ],
  },
  {
    id: 'ext-2',
    suite: 'Regression Suite',
    testClass: 'LoginTest',
    methodName: 'testLoginScenarios[TC_LOG_02]',
    browser: 'Chrome',
    status: 'PASS',
    durationMs: 2810,
    retries: 0,
    steps: [
      'Loaded row TC_LOG_02 from LoginData sheet',
      'Submitted invalid password to LoginPage',
      'Verified error banner text matches "Invalid email or password"',
    ],
    logOutput: [
      '2026-12-06 09:14:07.012 [TestNG-tests-1] INFO  LoginPage - Entered masked value into Login Password',
      '2026-12-06 09:14:08.920 [TestNG-tests-1] INFO  TestListener - PASSED TEST: testLoginScenarios',
    ],
  },
  {
    id: 'ext-3',
    suite: 'Regression Suite',
    testClass: 'CartManagementTest',
    methodName: 'testAddUpdateAndRemoveCartItem',
    browser: 'Firefox',
    status: 'RETRY_PASS',
    durationMs: 7640,
    retries: 1,
    steps: [
      'Attempt 1 failed: StaleElementReferenceException on dynamic cart subtotal refresh',
      'RetryAnalyzer triggered Retry Attempt 1/1 automatically',
      'Attempt 2 passed: Updated quantity 1 -> 3, verified subtotal 3x unit price, removed item cleanly',
    ],
    logOutput: [
      '2026-12-06 09:14:11.402 [TestNG-tests-2] WARN  RetryAnalyzer - Retrying test testAddUpdateAndRemoveCartItem | Attempt 1/1',
      '2026-12-06 09:14:18.910 [TestNG-tests-2] INFO  TestListener - PASSED TEST: testAddUpdateAndRemoveCartItem',
    ],
  },
  {
    id: 'ext-4',
    suite: 'Cross-Browser Suite',
    testClass: 'EndToEndCheckoutTest',
    methodName: 'testCompleteCustomerPurchaseJourney',
    browser: 'Edge',
    status: 'FAIL',
    durationMs: 9420,
    retries: 1,
    failureReason: 'AssertionError: Paid order total must match checkout grand total expected [269.98] but found [299.98] (Promo SAVE10 discount not applied on Edge checkout summary).',
    screenshotFile: 'screenshots/testCompleteCustomerPurchaseJourney_20261206_091428.png',
    steps: [
      'Logged in as customer.valid@shoppulse.example.com',
      'Searched "Wireless Headphones" -> Selected Matte Black PDP -> Added qty 1',
      'Updated cart qty to 2 & applied promo code SAVE10',
      'Filled shipping address, selected Express Shipping, entered test card',
      'Order placed (ORD-2026-88419) — Total assertion mismatch triggered failure screenshot',
    ],
    logOutput: [
      '2026-12-06 09:14:25.108 [TestNG-tests-3] INFO  EndToEndCheckoutTest - Order confirmed | OrderID=ORD-2026-88419 | Total=299.98',
      '2026-12-06 09:14:28.311 [TestNG-tests-3] ERROR TestListener - FAILED TEST: testCompleteCustomerPurchaseJourney | Reason: expected [269.98] but found [299.98]',
      '2026-12-06 09:14:28.604 [TestNG-tests-3] INFO  ScreenshotUtils - Saved failure screenshot: screenshots/testCompleteCustomerPurchaseJourney_20261206_091428.png',
    ],
  },
];

export const JENKINS_GUIDE_STEPS = [
  {
    step: '01. Install & Prepare Jenkins Server',
    details:
      'Install LTS Jenkins on Linux/Windows/Docker with JDK 17 and Apache Maven 3.9+ configured under Manage Jenkins -> Tools (`JDK-17`, `Maven-3.9`). Install the Pipeline, Git, HTML Publisher, and JUnit plugins.',
  },
  {
    step: '02. Configure GitHub Webhook & Credentials',
    details:
      'Add a Personal Access Token or SSH deploy key in Manage Jenkins -> Credentials. In GitHub Repository Settings -> Webhooks, point `https://<jenkins-host>/github-webhook/` to trigger builds on push or pull request events.',
  },
  {
    step: '03. Create Parameterized Pipeline Job',
    details:
      'Create a New Item -> Pipeline -> Pipeline script from SCM (Git). Point to your repository URL and `Jenkinsfile` at the root. Parameters (`SUITE_FILE`, `BROWSER`, `HEADLESS`) are automatically exposed via "Build with Parameters".',
  },
  {
    step: '04. Maven Build Command & Artifact Archiving',
    details:
      'Jenkins runs `mvn clean test -DsuiteXmlFile=${SUITE_FILE} -Dbrowser=${BROWSER} -Dheadless=${HEADLESS}`. In the `post { always { ... } }` block, JUnit XML results publish trend charts and Extent HTML reports + PNG failure screenshots + Log4j2 logs are archived.',
  },
];

export const GITHUB_WORKFLOW_DATA = {
  branchStrategy: [
    { branch: 'main', purpose: 'Production-stable, release-tagged framework baseline protected by PR reviews and passing smoke checks.' },
    { branch: 'develop', purpose: 'Integration branch where completed feature and page-object branches merge before release.' },
    { branch: 'feature/<module-name>', purpose: 'Short-lived branches per module (e.g. feature/checkout-pom, feature/excel-dataprovider).' },
    { branch: 'bugfix/<issue-id>', purpose: 'Targeted fixes for flaky locators, wait conditions, or CI environment adjustments.' },
  ],
  commitStandards: [
    'feat(pages): add CheckoutPage shipping tier and validation locators',
    'test(e2e): verify promo code subtotal calculation in EndToEndCheckoutTest',
    'fix(waits): replace brittle visibility check with FluentWait on cart subtotal',
    'chore(ci): configure headless flag and artifact retention in Jenkinsfile',
    'docs(readme): document Maven cross-browser CLI execution flags',
  ],
};

export const DEFAULT_RESUME_PROFILE: ResumeProfile = {
  candidateName: 'Aarav Kulkarni',
  roleTitle: 'QA Automation Engineer Intern',
  companyOrProgram: 'ShopPulse Commerce Systems',
  duration: 'Jan 2026 – Jun 2026',
  targetAppName: 'ShopPulse E-Commerce Platform',
  testCaseCount: '45+',
  regressionReduction: '65%',
};
