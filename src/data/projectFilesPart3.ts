import { ProjectFile } from '../types/framework';

export const PROJECT_FILES_PART_3: ProjectFile[] = [
  {
    path: 'src/test/java/com/shoppulse/base/BaseTest.java',
    name: 'BaseTest.java',
    layer: 'Base & Factory',
    language: 'java',
    summary: 'Base TestNG lifecycle class managing @BeforeMethod browser initialization, URL launch, and @AfterMethod driver teardown.',
    content: `package com.shoppulse.base;

import com.shoppulse.factory.DriverFactory;
import com.shoppulse.pages.HeaderComponent;
import com.shoppulse.utils.ConfigReader;
import com.shoppulse.utils.LoggerUtils;
import org.apache.logging.log4j.Logger;
import org.openqa.selenium.WebDriver;
import org.testng.annotations.AfterMethod;
import org.testng.annotations.BeforeMethod;
import org.testng.annotations.Optional;
import org.testng.annotations.Parameters;

/**
 * Parent class for all TestNG test classes. Guarantees clean browser isolation
 * per test method using ThreadLocal WebDriver management.
 */
public abstract class BaseTest {

    protected final Logger log = LoggerUtils.getLogger(this.getClass());
    protected HeaderComponent header;

    @Parameters({"browser"})
    @BeforeMethod(alwaysRun = true)
    public void setUp(@Optional("chrome") String browser) {
        WebDriver driver = DriverFactory.initDriver(browser);
        String appUrl = ConfigReader.getProperty("app.url");
        log.info("Navigating to application URL: {}", appUrl);
        driver.get(appUrl);
        this.header = new HeaderComponent(driver);
    }

    @AfterMethod(alwaysRun = true)
    public void tearDown() {
        DriverFactory.quitDriver();
    }

    protected WebDriver getDriver() {
        return DriverFactory.getDriver();
    }
}
`,
  },
  {
    path: 'src/test/java/com/shoppulse/listeners/RetryAnalyzer.java',
    name: 'RetryAnalyzer.java',
    layer: 'Listeners & Data',
    language: 'java',
    summary: 'TestNG IRetryAnalyzer automatically re-running transient/flaky UI failures up to max.retry.count.',
    content: `package com.shoppulse.listeners;

import com.shoppulse.utils.ConfigReader;
import com.shoppulse.utils.LoggerUtils;
import org.apache.logging.log4j.Logger;
import org.testng.IRetryAnalyzer;
import org.testng.ITestResult;

/**
 * Automatically retries failed tests to mitigate transient network or DOM timing flakiness.
 */
public class RetryAnalyzer implements IRetryAnalyzer {

    private static final Logger LOG = LoggerUtils.getLogger(RetryAnalyzer.class);
    private int currentAttempt = 0;
    private final int maxRetryCount = ConfigReader.getIntProperty("max.retry.count", 1);

    @Override
    public boolean retry(ITestResult result) {
        if (currentAttempt < maxRetryCount) {
            currentAttempt++;
            LOG.warn("Retrying test '{}' | Attempt {}/{}", result.getMethod().getMethodName(), currentAttempt, maxRetryCount);
            return true;
        }
        return false;
    }
}
`,
  },
  {
    path: 'src/test/java/com/shoppulse/listeners/AnnotationTransformer.java',
    name: 'AnnotationTransformer.java',
    layer: 'Listeners & Data',
    language: 'java',
    summary: 'TestNG IAnnotationTransformer globally attaching RetryAnalyzer to every @Test method without boilerplate.',
    content: `package com.shoppulse.listeners;

import org.testng.IAnnotationTransformer;
import org.testng.annotations.ITestAnnotation;

import java.lang.reflect.Constructor;
import java.lang.reflect.Method;

/**
 * Dynamically binds RetryAnalyzer to all @Test methods at suite startup.
 */
public class AnnotationTransformer implements IAnnotationTransformer {

    @Override
    public void transform(
            ITestAnnotation annotation, Class testClass, Constructor testConstructor, Method testMethod) {
        annotation.setRetryAnalyzer(RetryAnalyzer.class);
    }
}
`,
  },
  {
    path: 'src/test/java/com/shoppulse/listeners/TestListener.java',
    name: 'TestListener.java',
    layer: 'Listeners & Data',
    language: 'java',
    summary: 'ITestListener integrating ExtentReports, Log4j2 exception logging, failure screenshot capture, and post-suite email dispatch.',
    content: `package com.shoppulse.listeners;

import com.aventstack.extentreports.ExtentReports;
import com.aventstack.extentreports.ExtentTest;
import com.aventstack.extentreports.MediaEntityBuilder;
import com.aventstack.extentreports.Status;
import com.shoppulse.factory.DriverFactory;
import com.shoppulse.utils.EmailReportUtils;
import com.shoppulse.utils.ExtentReportManager;
import com.shoppulse.utils.LoggerUtils;
import com.shoppulse.utils.ScreenshotUtils;
import org.apache.logging.log4j.Logger;
import org.openqa.selenium.WebDriver;
import org.testng.ITestContext;
import org.testng.ITestListener;
import org.testng.ITestResult;

/**
 * Captures live test execution events for ExtentReports, Log4j2, and failure screenshots.
 */
public class TestListener implements ITestListener {

    private static final Logger LOG = LoggerUtils.getLogger(TestListener.class);
    private static final ExtentReports EXTENT = ExtentReportManager.getExtentReports();

    @Override
    public void onTestStart(ITestResult result) {
        String testName = result.getTestClass().getRealClass().getSimpleName()
                + " :: " + result.getMethod().getMethodName();
        ExtentTest extentTest = EXTENT.createTest(testName, result.getMethod().getDescription());
        extentTest.assignCategory(result.getMethod().getGroups());
        ExtentReportManager.setTest(extentTest);
        LOG.info("STARTED TEST: {}", testName);
    }

    @Override
    public void onTestSuccess(ITestResult result) {
        ExtentReportManager.getTest().log(Status.PASS, "Test executed successfully.");
        LOG.info("PASSED TEST: {}", result.getMethod().getMethodName());
        ExtentReportManager.removeTest();
    }

    @Override
    public void onTestFailure(ITestResult result) {
        String methodName = result.getMethod().getMethodName();
        Throwable error = result.getThrowable();
        LOG.error("FAILED TEST: {} | Reason: {}", methodName, error != null ? error.getMessage() : "Unknown", error);

        ExtentTest test = ExtentReportManager.getTest();
        test.log(Status.FAIL, error);

        try {
            WebDriver driver = DriverFactory.getDriver();
            ScreenshotUtils.captureScreenshot(driver, methodName);
            String base64Img = ScreenshotUtils.captureBase64Screenshot(driver);
            test.fail("Failure Screenshot Captured:",
                    MediaEntityBuilder.createScreenCaptureFromBase64String(base64Img, methodName).build());
        } catch (Exception ex) {
            LOG.warn("Could not attach screenshot for {}: {}", methodName, ex.getMessage());
        } finally {
            ExtentReportManager.removeTest();
        }
    }

    @Override
    public void onTestSkipped(ITestResult result) {
        ExtentTest test = ExtentReportManager.getTest();
        if (test != null) {
            test.log(Status.SKIP, "Test skipped (or scheduled for retry): " + result.getThrowable());
        }
        LOG.warn("SKIPPED TEST: {}", result.getMethod().getMethodName());
        ExtentReportManager.removeTest();
    }

    @Override
    public void onFinish(ITestContext context) {
        EXTENT.flush();
        int passed = context.getPassedTests().size();
        int failed = context.getFailedTests().size();
        int skipped = context.getSkippedTests().size();
        LOG.info("SUITE FINISHED [{}] | Passed={} | Failed={} | Skipped={}",
                context.getName(), passed, failed, skipped);

        EmailReportUtils.sendExecutionReport(ExtentReportManager.getLatestReportPath(), passed, failed, skipped);
    }
}
`,
  },
  {
    path: 'src/test/java/com/shoppulse/testdata/TestDataProviders.java',
    name: 'TestDataProviders.java',
    layer: 'Listeners & Data',
    language: 'java',
    summary: 'TestNG @DataProvider factory reading Excel datasets via Apache POI and generating unique dynamic registration payloads.',
    content: `package com.shoppulse.testdata;

import com.shoppulse.utils.ConfigReader;
import com.shoppulse.utils.ExcelUtils;
import org.testng.annotations.DataProvider;

import java.util.UUID;

/**
 * Centralizes DataProviders backed by Excel (.xlsx) sheets and dynamic runtime generators.
 */
public final class TestDataProviders {

    private TestDataProviders() {
        // DataProvider container
    }

    private static String getExcelPath() {
        return ConfigReader.getProperty("testdata.excel.path", "src/test/resources/testdata/TestData.xlsx");
    }

    @DataProvider(name = "loginData", parallel = true)
    public static Object[][] provideLoginData() {
        return ExcelUtils.getSheetDataAsMaps(getExcelPath(), "LoginData");
    }

    @DataProvider(name = "searchData", parallel = true)
    public static Object[][] provideSearchData() {
        return ExcelUtils.getSheetDataAsMaps(getExcelPath(), "SearchData");
    }

    @DataProvider(name = "checkoutData")
    public static Object[][] provideCheckoutData() {
        return ExcelUtils.getSheetDataAsMaps(getExcelPath(), "CheckoutData");
    }

    @DataProvider(name = "dynamicRegistrationData")
    public static Object[][] provideDynamicRegistrationData() {
        String uniqueSuffix = UUID.randomUUID().toString().substring(0, 8);
        return new Object[][]{
                {"Aarav", "Mehta", "aarav.mehta." + uniqueSuffix + "@shoppulse-qa.example.com", "9876543210", "QaPass@2026!"},
                {"Elena", "Rostova", "elena.rostova." + uniqueSuffix + "@shoppulse-qa.example.com", "9811223344", "ShopTest#901"}
        };
    }
}
`,
  },
  {
    path: 'src/test/java/com/shoppulse/utils/TestDataGenerator.java',
    name: 'TestDataGenerator.java',
    layer: 'Listeners & Data',
    language: 'java',
    summary: 'Standalone Apache POI utility that generates TestData.xlsx with LoginData, SearchData, and CheckoutData sheets.',
    content: `package com.shoppulse.utils;

import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.usermodel.Workbook;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;

import java.io.FileOutputStream;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;

/**
 * Run once via Maven or IDE to bootstrap src/test/resources/testdata/TestData.xlsx.
 */
public class TestDataGenerator {

    public static void main(String[] args) throws IOException {
        Path path = Paths.get("src/test/resources/testdata/TestData.xlsx");
        Files.createDirectories(path.getParent());

        try (Workbook workbook = new XSSFWorkbook()) {
            createLoginSheet(workbook);
            createSearchSheet(workbook);
            createCheckoutSheet(workbook);

            try (FileOutputStream fos = new FileOutputStream(path.toFile())) {
                workbook.write(fos);
            }
        }
        System.out.println("Generated Excel workbook at: " + path.toAbsolutePath());
    }

    private static void createLoginSheet(Workbook wb) {
        Sheet sheet = wb.createSheet("LoginData");
        writeRow(sheet, 0, "CaseId", "Email", "Password", "ExpectedOutcome", "ExpectedError");
        writeRow(sheet, 1, "TC_LOG_01", "customer.valid@shoppulse.example.com", "ShopPass@123", "SUCCESS", "");
        writeRow(sheet, 2, "TC_LOG_02", "customer.valid@shoppulse.example.com", "WrongPass!99", "FAILURE", "Invalid email or password");
        writeRow(sheet, 3, "TC_LOG_03", "unregistered.user@shoppulse.example.com", "ShopPass@123", "FAILURE", "Invalid email or password");
        writeRow(sheet, 4, "TC_LOG_04", "", "ShopPass@123", "FAILURE", "Email is required");
    }

    private static void createSearchSheet(Workbook wb) {
        Sheet sheet = wb.createSheet("SearchData");
        writeRow(sheet, 0, "CaseId", "Keyword", "ExpectedMinResults", "TargetProduct");
        writeRow(sheet, 1, "TC_SRCH_01", "Wireless Headphones", "2", "Noise-Canceling Wireless Headphones");
        writeRow(sheet, 2, "TC_SRCH_02", "Mechanical Keyboard", "1", "Tactile Mechanical Keyboard");
        writeRow(sheet, 3, "TC_SRCH_03", "NonExistentSkuXYZ999", "0", "");
    }

    private static void createCheckoutSheet(Workbook wb) {
        Sheet sheet = wb.createSheet("CheckoutData");
        writeRow(sheet, 0, "CaseId", "Email", "Password", "SearchKeyword", "ProductName",
                "Variant", "InitialQty", "UpdatedQty", "PromoCode", "FullName", "Address",
                "City", "State", "Zip", "Country", "ExpressShipping", "CardNumber", "Expiry", "CVV");
        writeRow(sheet, 1, "TC_E2E_01", "customer.valid@shoppulse.example.com", "ShopPass@123",
                "Wireless Headphones", "Noise-Canceling Wireless Headphones", "Matte Black",
                "1", "2", "SAVE10", "Rohan Kulkarni", "420 Market Street, Suite 500",
                "San Francisco", "California", "94105", "United States", "true",
                "4111111111111111", "12/28", "742");
    }

    private static void writeRow(Sheet sheet, int rowIndex, String... values) {
        Row row = sheet.createRow(rowIndex);
        for (int i = 0; i < values.length; i++) {
            row.createCell(i).setCellValue(values[i]);
        }
    }
}
`,
  },
  {
    path: 'src/test/java/com/shoppulse/tests/RegistrationTest.java',
    name: 'RegistrationTest.java',
    layer: 'Test Suites',
    language: 'java',
    summary: 'Automated tests for Module 01 (User Registration) covering dynamic unique account creation and mismatched password validation.',
    content: `package com.shoppulse.tests;

import com.shoppulse.base.BaseTest;
import com.shoppulse.pages.RegisterPage;
import com.shoppulse.testdata.TestDataProviders;
import org.testng.Assert;
import org.testng.annotations.Test;

/**
 * Covers Module 01: User Registration positive and negative scenarios.
 */
public class RegistrationTest extends BaseTest {

    @Test(
            dataProvider = "dynamicRegistrationData",
            dataProviderClass = TestDataProviders.class,
            groups = {"smoke", "regression"},
            description = "Verify new customer account creation with unique dynamic email"
    )
    public void testValidUserRegistration(
            String firstName, String lastName, String uniqueEmail, String phone, String password) {

        RegisterPage registerPage = header.navigateToRegister();
        registerPage
                .fillRegistrationForm(firstName, lastName, uniqueEmail, phone, password, password)
                .acceptTermsIfUnchecked()
                .submitRegistration();

        Assert.assertTrue(registerPage.isRegistrationSuccessful(),
                "Registration confirmation banner should be visible for valid user.");
        Assert.assertTrue(registerPage.getSuccessMessage().toLowerCase().contains("welcome"),
                "Success banner should welcome the newly registered customer.");
    }

    @Test(
            groups = {"regression"},
            description = "Verify validation error when password and confirm password do not match"
    )
    public void testRegistrationFailsOnPasswordMismatch() {
        RegisterPage registerPage = header.navigateToRegister();
        registerPage
                .fillRegistrationForm("Neha", "Sharma", "neha.mismatch@shoppulse-qa.example.com",
                        "9876500011", "StrongPass@123", "DifferentPass@999")
                .acceptTermsIfUnchecked()
                .submitRegistration();

        Assert.assertFalse(registerPage.isRegistrationSuccessful(),
                "Registration must not succeed when passwords do not match.");
        Assert.assertTrue(registerPage.getErrorMessage().toLowerCase().contains("match"),
                "Validation banner should state that passwords do not match.");
    }
}
`,
  },
  {
    path: 'src/test/java/com/shoppulse/tests/LoginTest.java',
    name: 'LoginTest.java',
    layer: 'Test Suites',
    language: 'java',
    summary: 'Data-driven Login & Logout tests validating Excel credentials, header session state, and negative auth alerts.',
    content: `package com.shoppulse.tests;

import com.shoppulse.base.BaseTest;
import com.shoppulse.pages.HeaderComponent;
import com.shoppulse.pages.LoginPage;
import com.shoppulse.testdata.TestDataProviders;
import org.testng.Assert;
import org.testng.annotations.Test;

import java.util.Map;

/**
 * Covers Module 02 (Login) and Module 09 (Logout) using Excel-driven datasets.
 */
public class LoginTest extends BaseTest {

    @Test(
            dataProvider = "loginData",
            dataProviderClass = TestDataProviders.class,
            groups = {"smoke", "regression"},
            description = "Data-driven login validation across valid and invalid credential combinations"
    )
    public void testLoginScenarios(Map<String, String> testData) {
        String email = testData.get("Email");
        String password = testData.get("Password");
        String expectedOutcome = testData.get("ExpectedOutcome");
        String expectedError = testData.get("ExpectedError");

        LoginPage loginPage = header.navigateToLogin();

        if ("SUCCESS".equalsIgnoreCase(expectedOutcome)) {
            HeaderComponent authenticatedHeader = loginPage.loginWithValidCredentials(email, password);
            Assert.assertTrue(authenticatedHeader.isUserLoggedIn(),
                    "Authenticated user profile indicator should be visible after login.");

            // Module 09: Verify clean Logout returns user to Login page
            LoginPage postLogoutPage = authenticatedHeader.logout();
            Assert.assertTrue(postLogoutPage.isAtLoginPage(),
                    "User should be redirected to login page after logout.");
        } else {
            loginPage.loginExpectingError(email, password);
            Assert.assertTrue(loginPage.isErrorDisplayed(),
                    "Error alert should display for invalid login attempt: " + testData.get("CaseId"));
            Assert.assertTrue(loginPage.getErrorText().toLowerCase().contains(expectedError.toLowerCase()),
                    "Expected error text mismatch for case: " + testData.get("CaseId"));
        }
    }
}
`,
  },
  {
    path: 'src/test/java/com/shoppulse/tests/ProductSearchAndDetailsTest.java',
    name: 'ProductSearchAndDetailsTest.java',
    layer: 'Test Suites',
    language: 'java',
    summary: 'Tests for Modules 03 & 04 validating keyword search, price ascending sort order, empty search handling, and PDP metadata.',
    content: `package com.shoppulse.tests;

import com.shoppulse.base.BaseTest;
import com.shoppulse.pages.ProductDetailsPage;
import com.shoppulse.pages.SearchResultsPage;
import com.shoppulse.testdata.TestDataProviders;
import org.testng.Assert;
import org.testng.annotations.Test;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Map;

/**
 * Covers Module 03 (Product Search) and Module 04 (Product Details).
 */
public class ProductSearchAndDetailsTest extends BaseTest {

    @Test(
            dataProvider = "searchData",
            dataProviderClass = TestDataProviders.class,
            groups = {"regression"},
            description = "Verify search result count, empty states, and product detail page integrity"
    )
    public void testSearchAndProductDetails(Map<String, String> testData) {
        String keyword = testData.get("Keyword");
        int expectedMin = Integer.parseInt(testData.get("ExpectedMinResults"));
        String targetProduct = testData.get("TargetProduct");

        SearchResultsPage resultsPage = header.searchProduct(keyword);

        if (expectedMin == 0) {
            Assert.assertTrue(resultsPage.isEmptyStateDisplayed(),
                    "Empty search state should render for unmatched query: " + keyword);
            return;
        }

        Assert.assertTrue(resultsPage.getDisplayedProductCount() >= expectedMin,
                "Expected at least " + expectedMin + " results for keyword: " + keyword);

        ProductDetailsPage pdp = resultsPage.selectProductByName(targetProduct);
        Assert.assertTrue(pdp.getProductTitle().toLowerCase().contains(targetProduct.toLowerCase()),
                "PDP heading should match selected product.");
        Assert.assertTrue(pdp.getUnitPrice() > 0, "Product unit price must be positive.");
        Assert.assertFalse(pdp.getSku().isBlank(), "Product SKU must be displayed.");
        Assert.assertTrue(pdp.isInStock(), "Target product should be available in stock.");
    }

    @Test(
            groups = {"regression"},
            description = "Verify Low-to-High price sorting orders catalog prices monotonically"
    )
    public void testProductPriceSortingLowToHigh() {
        SearchResultsPage resultsPage = header.searchProduct("Headphones");
        resultsPage.sortBy("Price: Low to High");

        List<Double> displayedPrices = resultsPage.getAllProductPrices();
        List<Double> expectedSortedPrices = new ArrayList<>(displayedPrices);
        Collections.sort(expectedSortedPrices);

        Assert.assertEquals(displayedPrices, expectedSortedPrices,
                "Product grid prices should be sorted in ascending order.");
    }
}
`,
  },
  {
    path: 'src/test/java/com/shoppulse/tests/CartManagementTest.java',
    name: 'CartManagementTest.java',
    layer: 'Test Suites',
    language: 'java',
    summary: 'Tests for Modules 05 & 06 verifying Add to Cart badge increments, quantity recalculations, promo codes, and item removal.',
    content: `package com.shoppulse.tests;

import com.shoppulse.base.BaseTest;
import com.shoppulse.pages.CartPage;
import com.shoppulse.pages.ProductDetailsPage;
import com.shoppulse.pages.SearchResultsPage;
import org.testng.Assert;
import org.testng.annotations.Test;

/**
 * Covers Module 05 (Add to Cart) and Module 06 (Update & Remove Cart Items).
 */
public class CartManagementTest extends BaseTest {

    @Test(
            groups = {"smoke", "regression"},
            description = "Verify adding item, updating quantity recalculates subtotal, and removing clears cart"
    )
    public void testAddUpdateAndRemoveCartItem() {
        SearchResultsPage resultsPage = header.searchProduct("Wireless Headphones");
        ProductDetailsPage pdp = resultsPage.selectProductByName("Noise-Canceling Wireless Headphones");

        double unitPrice = pdp.getUnitPrice();
        pdp.selectVariant("Matte Black").setQuantity(1).addToCart();

        Assert.assertTrue(pdp.isAddedToCartToastVisible(),
                "Added-to-cart confirmation toast should appear.");
        Assert.assertEquals(header.getCartBadgeQuantity(), 1,
                "Header cart badge should reflect 1 item added.");

        CartPage cartPage = pdp.clickViewCart();
        Assert.assertEquals(cartPage.getCartLineItemCount(), 1, "Cart should contain 1 line item.");
        Assert.assertEquals(cartPage.getSubtotalAmount(), unitPrice, 0.01,
                "Initial subtotal should match single unit price.");

        // Module 06: Update quantity from 1 to 3 and assert exact subtotal math
        cartPage.updateItemQuantity(0, 3);
        Assert.assertEquals(cartPage.getSubtotalAmount(), unitPrice * 3, 0.01,
                "Subtotal should equal 3x unit price after quantity update.");

        // Remove item and confirm empty state
        cartPage.removeItem(0);
        Assert.assertTrue(cartPage.isCartEmpty(),
                "Cart empty state banner should appear after removing the last item.");
    }
}
`,
  },
  {
    path: 'src/test/java/com/shoppulse/tests/EndToEndCheckoutTest.java',
    name: 'EndToEndCheckoutTest.java',
    layer: 'Test Suites',
    language: 'java',
    summary: 'Full 9-module E2E business journey: Login -> Search -> PDP -> Add to Cart -> Update Cart -> Checkout -> Order Confirmation -> Logout.',
    content: `package com.shoppulse.tests;

import com.shoppulse.base.BaseTest;
import com.shoppulse.pages.CartPage;
import com.shoppulse.pages.CheckoutPage;
import com.shoppulse.pages.HeaderComponent;
import com.shoppulse.pages.LoginPage;
import com.shoppulse.pages.OrderConfirmationPage;
import com.shoppulse.pages.ProductDetailsPage;
import com.shoppulse.pages.SearchResultsPage;
import com.shoppulse.testdata.TestDataProviders;
import com.shoppulse.utils.ExcelUtils;
import org.testng.Assert;
import org.testng.annotations.Test;

import java.util.Map;

/**
 * Full End-to-End Business Flow covering Modules 02 through 09 in a single cohesive journey.
 */
public class EndToEndCheckoutTest extends BaseTest {

    @Test(
            dataProvider = "checkoutData",
            dataProviderClass = TestDataProviders.class,
            groups = {"e2e", "smoke"},
            description = "Complete E2E purchase journey from customer login to order confirmation and logout"
    )
    public void testCompleteCustomerPurchaseJourney(Map<String, String> data) {
        // 1. Login
        LoginPage loginPage = header.navigateToLogin();
        HeaderComponent authHeader = loginPage.loginWithValidCredentials(
                data.get("Email"), data.get("Password"));
        Assert.assertTrue(authHeader.isUserLoggedIn(), "Customer login must succeed before checkout.");

        // 2. Product Search & Details
        SearchResultsPage searchResults = authHeader.searchProduct(data.get("SearchKeyword"));
        ProductDetailsPage pdp = searchResults.selectProductByName(data.get("ProductName"));
        Assert.assertTrue(pdp.isInStock(), "Product must be in stock for E2E checkout.");

        // 3. Add to Cart & Update Cart
        int initialQty = Integer.parseInt(data.get("InitialQty"));
        int updatedQty = Integer.parseInt(data.get("UpdatedQty"));
        pdp.selectVariant(data.get("Variant")).setQuantity(initialQty).addToCart();

        CartPage cartPage = pdp.clickViewCart();
        cartPage.updateItemQuantity(0, updatedQty);
        if (!data.get("PromoCode").isBlank()) {
            cartPage.applyPromoCode(data.get("PromoCode"));
        }
        double cartSubtotal = cartPage.getSubtotalAmount();
        Assert.assertTrue(cartSubtotal > 0, "Cart subtotal must be greater than zero.");

        // 4. Checkout Process
        CheckoutPage checkoutPage = cartPage.proceedToCheckout();
        boolean express = Boolean.parseBoolean(data.get("ExpressShipping"));
        checkoutPage
                .enterShippingAddress(
                        data.get("FullName"), data.get("Address"), data.get("City"),
                        data.get("State"), data.get("Zip"), data.get("Country"))
                .selectShippingMethod(express)
                .enterPaymentDetails(data.get("CardNumber"), data.get("Expiry"), data.get("CVV"));

        double expectedGrandTotal = checkoutPage.getGrandTotal();

        // 5. Order Confirmation
        OrderConfirmationPage confirmationPage = checkoutPage.placeOrder();
        Assert.assertTrue(confirmationPage.isOrderConfirmed(),
                "Order confirmation heading must be visible.");
        String orderId = confirmationPage.getOrderId();
        Assert.assertFalse(orderId.isBlank(), "Order reference ID must be generated.");
        Assert.assertEquals(confirmationPage.getTotalPaid(), expectedGrandTotal, 0.01,
                "Paid order total must match checkout grand total.");

        log.info("Order confirmed successfully | OrderID={} | Total={}", orderId, expectedGrandTotal);

        // Write execution status back to Excel sheet
        ExcelUtils.writeCellResult(
                "src/test/resources/testdata/TestData.xlsx", "CheckoutData", 1, 19, "PASS (" + orderId + ")");

        // 6. Logout
        HeaderComponent postOrderHeader = confirmationPage.continueShopping();
        LoginPage loggedOutPage = postOrderHeader.logout();
        Assert.assertTrue(loggedOutPage.isAtLoginPage(),
                "Customer session should terminate cleanly upon logout.");
    }
}
`,
  },
  {
    path: 'Jenkinsfile',
    name: 'Jenkinsfile',
    layer: 'CI/CD & Docs',
    language: 'groovy',
    summary: 'Declarative Jenkins CI/CD pipeline supporting parameterized suite/browser/headless execution and artifact archiving.',
    content: `pipeline {
    agent any

    tools {
        jdk 'JDK-17'
        maven 'Maven-3.9'
    }

    parameters {
        choice(name: 'SUITE_FILE', choices: ['testng.xml', 'crossbrowser.xml'], description: 'Select TestNG XML Suite')
        choice(name: 'BROWSER', choices: ['chrome', 'firefox', 'edge'], description: 'Target Browser')
        booleanParam(name: 'HEADLESS', defaultValue: true, description: 'Run browsers in headless mode on Jenkins agent')
    }

    stages {
        stage('Checkout Source') {
            steps {
                checkout scm
            }
        }

        stage('Compile & Validate') {
            steps {
                sh 'mvn clean test-compile'
            }
        }

        stage('Generate Test Data Workbook') {
            steps {
                sh 'mvn exec:java -Dexec.mainClass="com.shoppulse.utils.TestDataGenerator" -Dexec.classpathScope=test || true'
            }
        }

        stage('Execute Automated Tests') {
            steps {
                sh """
                    mvn test \\
                      -DsuiteXmlFile=\${params.SUITE_FILE} \\
                      -Dbrowser=\${params.BROWSER} \\
                      -Dheadless=\${params.HEADLESS}
                """
            }
        }
    }

    post {
        always {
            junit allowEmptyResults: true, testResults: 'target/surefire-reports/junitreports/*.xml'
            archiveArtifacts artifacts: 'reports/*.html, screenshots/*.png, logs/*.log', allowEmptyArchive: true
        }
        failure {
            echo 'Test suite failed. Inspect archived Extent HTML report and failure screenshots.'
        }
    }
}
`,
  },
  {
    path: '.gitignore',
    name: '.gitignore',
    layer: 'CI/CD & Docs',
    language: 'gitignore',
    summary: 'Git ignore rules excluding Maven target builds, IDE metadata, generated reports, logs, and failure screenshots.',
    content: `# Maven & Build Outputs
target/
pom.xml.tag
pom.xml.releaseBackup
pom.xml.versionsBackup
release.properties

# IDE & OS Files
.idea/
*.iml
.vscode/
.classpath
.project
.settings/
.DS_Store
Thumbs.db

# Runtime Test Artifacts
reports/
screenshots/
logs/
test-output/
`,
  },
  {
    path: 'README.md',
    name: 'README.md',
    layer: 'CI/CD & Docs',
    language: 'markdown',
    summary: 'Complete GitHub repository documentation covering architecture, prerequisites, Maven commands, CI/CD, and reporting.',
    content: `# ShopPulse QA — End-to-End E-Commerce Automation Framework

A production-grade, thread-safe UI Test Automation Framework built with **Java 17**, **Selenium WebDriver 4**, **TestNG**, **Maven**, **Page Object Model (POM)**, **Apache POI**, **ExtentReports 5**, **Log4j2**, and **Jenkins CI/CD**.

## Core Capabilities
- **9 End-to-End E-Commerce Modules**: User Registration, Login, Product Search, Product Details, Add to Cart, Update Cart, Checkout Process, Order Confirmation, and Logout.
- **Parallel & Cross-Browser Ready**: \`ThreadLocal<WebDriver>\` and \`ThreadLocal<ExtentTest>\` enable isolated parallel runs across Chrome, Firefox, and Edge.
- **Data-Driven Testing**: Apache POI \`.xlsx\` reader/writer mapped directly to TestNG \`@DataProvider\` methods plus dynamic UUID generators.
- **Resilient Failure Handling**: Global \`RetryAnalyzer\` via \`IAnnotationTransformer\`, automated Base64 + PNG failure screenshots in \`ITestListener\`, and structured Log4j2 rolling file logs.
- **CI/CD Native**: Parameterized \`Jenkinsfile\` and Maven Surefire CLI overrides (\`-Dbrowser\`, \`-Dheadless\`, \`-DsuiteXmlFile\`).

## Project Structure
\`\`\`text
shoppulse-ecommerce-automation/
├── pom.xml
├── testng.xml
├── crossbrowser.xml
├── Jenkinsfile
├── src/
│   ├── main/java/com/shoppulse/
│   │   ├── factory/DriverFactory.java
│   │   ├── pages/ (BasePage + 9 Module Page Objects)
│   │   └── utils/ (ConfigReader, WaitUtils, ExcelUtils, ScreenshotUtils, ExtentReportManager, EmailReportUtils, LoggerUtils)
│   └── test/
│       ├── java/com/shoppulse/
│       │   ├── base/BaseTest.java
│       │   ├── listeners/ (TestListener, RetryAnalyzer, AnnotationTransformer)
│       │   ├── testdata/TestDataProviders.java
│       │   └── tests/ (RegistrationTest, LoginTest, ProductSearchAndDetailsTest, CartManagementTest, EndToEndCheckoutTest)
│       └── resources/
│           ├── config.properties
│           ├── log4j2.xml
│           └── testdata/TestData.xlsx
\`\`\`

## Quick Start
1. **Prerequisites**: JDK 17+, Apache Maven 3.8+, Chrome/Firefox/Edge installed locally.
2. **Generate Sample Excel Workbook**:
   \`\`\`bash
   mvn test-compile exec:java -Dexec.mainClass="com.shoppulse.utils.TestDataGenerator" -Dexec.classpathScope=test
   \`\`\`
3. **Run Full Regression Suite (Chrome)**:
   \`\`\`bash
   mvn clean test -DsuiteXmlFile=testng.xml -Dbrowser=chrome -Dheadless=false
   \`\`\`
4. **Run Cross-Browser Parallel Suite (Headless CI Mode)**:
   \`\`\`bash
   mvn clean test -DsuiteXmlFile=crossbrowser.xml -Dheadless=true
   \`\`\`

## Reports & Logs
- **Extent HTML Dashboard**: Generated per run in \`reports/ShopPulse_ExtentReport_<timestamp>.html\`.
- **Failure Screenshots**: Saved in \`screenshots/\` and embedded inline as Base64 inside ExtentReports.
- **Log4j2 Rolling Logs**: Written to \`logs/shoppulse-automation.log\`.
`,
  },
];
