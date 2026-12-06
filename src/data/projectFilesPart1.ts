import { ProjectFile } from '../types/framework';

export const PROJECT_FILES_PART_1: ProjectFile[] = [
  {
    path: 'pom.xml',
    name: 'pom.xml',
    layer: 'Build & Config',
    language: 'xml',
    summary: 'Maven Project Object Model with Selenium 4, TestNG, Apache POI, ExtentReports 5, Log4j2, Jakarta Mail, and Surefire CI/CD plugins.',
    content: `<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0"
         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 http://maven.apache.org/xsd/maven-4.0.0.xsd">
    <modelVersion>4.0.0</modelVersion>

    <groupId>com.shoppulse</groupId>
    <artifactId>shoppulse-ecommerce-automation</artifactId>
    <version>1.0.0</version>
    <packaging>jar</packaging>

    <name>ShopPulse E-Commerce Automation Framework</name>
    <description>End-to-End Selenium WebDriver + TestNG + POM + Data-Driven Automation Framework</description>

    <properties>
        <project.build.sourceEncoding>UTF-8</project.build.sourceEncoding>
        <maven.compiler.source>17</maven.compiler.source>
        <maven.compiler.target>17</maven.compiler.target>
        <selenium.version>4.25.0</selenium.version>
        <testng.version>7.10.2</testng.version>
        <poi.version>5.3.0</poi.version>
        <extentreports.version>5.1.2</extentreports.version>
        <log4j.version>2.24.1</log4j.version>
        <commons-io.version>2.17.0</commons-io.version>
        <jakarta-mail.version>2.0.3</jakarta-mail.version>
        <suiteXmlFile>testng.xml</suiteXmlFile>
    </properties>

    <dependencies>
        <!-- Selenium WebDriver (Includes Selenium Manager for automatic browser driver resolution) -->
        <dependency>
            <groupId>org.seleniumhq.selenium</groupId>
            <artifactId>selenium-java</artifactId>
            <version>\${selenium.version}</version>
        </dependency>

        <!-- TestNG Framework -->
        <dependency>
            <groupId>org.testng</groupId>
            <artifactId>testng</artifactId>
            <version>\${testng.version}</version>
        </dependency>

        <!-- Apache POI for Excel (.xlsx) Read/Write Operations -->
        <dependency>
            <groupId>org.apache.poi</groupId>
            <artifactId>poi</artifactId>
            <version>\${poi.version}</version>
        </dependency>
        <dependency>
            <groupId>org.apache.poi</groupId>
            <artifactId>poi-ooxml</artifactId>
            <version>\${poi.version}</version>
        </dependency>

        <!-- ExtentReports for Rich HTML Dashboards -->
        <dependency>
            <groupId>com.aventstack</groupId>
            <artifactId>extentreports</artifactId>
            <version>\${extentreports.version}</version>
        </dependency>

        <!-- Apache Log4j2 for Structured Logging -->
        <dependency>
            <groupId>org.apache.logging.log4j</groupId>
            <artifactId>log4j-api</artifactId>
            <version>\${log4j.version}</version>
        </dependency>
        <dependency>
            <groupId>org.apache.logging.log4j</groupId>
            <artifactId>log4j-core</artifactId>
            <version>\${log4j.version}</version>
        </dependency>

        <!-- Commons IO for Screenshot File Operations -->
        <dependency>
            <groupId>commons-io</groupId>
            <artifactId>commons-io</artifactId>
            <version>\${commons-io.version}</version>
        </dependency>

        <!-- Jakarta Mail for Automated Email Report Dispatch -->
        <dependency>
            <groupId>com.sun.mail</groupId>
            <artifactId>jakarta.mail</artifactId>
            <version>\${jakarta-mail.version}</version>
        </dependency>
    </dependencies>

    <build>
        <plugins>
            <!-- Maven Compiler Plugin -->
            <plugin>
                <groupId>org.apache.maven.plugins</groupId>
                <artifactId>maven-compiler-plugin</artifactId>
                <version>3.13.0</version>
                <configuration>
                    <source>\${maven.compiler.source}</source>
                    <target>\${maven.compiler.target}</target>
                </configuration>
            </plugin>

            <!-- Maven Surefire Plugin for TestNG Execution & CLI Overrides -->
            <plugin>
                <groupId>org.apache.maven.plugins</groupId>
                <artifactId>maven-surefire-plugin</artifactId>
                <version>3.5.0</version>
                <configuration>
                    <suiteXmlFiles>
                        <suiteXmlFile>\${suiteXmlFile}</suiteXmlFile>
                    </suiteXmlFiles>
                    <systemPropertyVariables>
                        <browser>\${browser}</browser>
                        <headless>\${headless}</headless>
                        <env>\${env}</env>
                    </systemPropertyVariables>
                    <testFailureIgnore>false</testFailureIgnore>
                </configuration>
            </plugin>
        </plugins>
    </build>
</project>
`,
  },
  {
    path: 'testng.xml',
    name: 'testng.xml',
    layer: 'Build & Config',
    language: 'xml',
    summary: 'Primary TestNG regression suite with parallel test execution, TestListener, and global RetryAnalyzer transformer.',
    content: `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE suite SYSTEM "https://testng.org/testng-1.0.dtd">
<suite name="ShopPulse E-Commerce Regression Suite" parallel="tests" thread-count="3" verbose="1">

    <listeners>
        <listener class-name="com.shoppulse.listeners.TestListener"/>
        <listener class-name="com.shoppulse.listeners.AnnotationTransformer"/>
    </listeners>

    <test name="Authentication &amp; Registration Module">
        <parameter name="browser" value="chrome"/>
        <classes>
            <class name="com.shoppulse.tests.RegistrationTest"/>
            <class name="com.shoppulse.tests.LoginTest"/>
        </classes>
    </test>

    <test name="Catalog Search &amp; Cart Management Module">
        <parameter name="browser" value="chrome"/>
        <classes>
            <class name="com.shoppulse.tests.ProductSearchAndDetailsTest"/>
            <class name="com.shoppulse.tests.CartManagementTest"/>
        </classes>
    </test>

    <test name="End-to-End Checkout &amp; Order Module">
        <parameter name="browser" value="chrome"/>
        <classes>
            <class name="com.shoppulse.tests.EndToEndCheckoutTest"/>
        </classes>
    </test>

</suite>
`,
  },
  {
    path: 'crossbrowser.xml',
    name: 'crossbrowser.xml',
    layer: 'Build & Config',
    language: 'xml',
    summary: 'Cross-browser parallel TestNG suite running critical E2E checkout scenarios simultaneously across Chrome, Firefox, and Edge.',
    content: `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE suite SYSTEM "https://testng.org/testng-1.0.dtd">
<suite name="ShopPulse Cross-Browser Parallel Suite" parallel="tests" thread-count="3" verbose="1">

    <listeners>
        <listener class-name="com.shoppulse.listeners.TestListener"/>
        <listener class-name="com.shoppulse.listeners.AnnotationTransformer"/>
    </listeners>

    <test name="Chrome Execution">
        <parameter name="browser" value="chrome"/>
        <classes>
            <class name="com.shoppulse.tests.LoginTest"/>
            <class name="com.shoppulse.tests.EndToEndCheckoutTest"/>
        </classes>
    </test>

    <test name="Firefox Execution">
        <parameter name="browser" value="firefox"/>
        <classes>
            <class name="com.shoppulse.tests.LoginTest"/>
            <class name="com.shoppulse.tests.EndToEndCheckoutTest"/>
        </classes>
    </test>

    <test name="Edge Execution">
        <parameter name="browser" value="edge"/>
        <classes>
            <class name="com.shoppulse.tests.LoginTest"/>
            <class name="com.shoppulse.tests.EndToEndCheckoutTest"/>
        </classes>
    </test>

</suite>
`,
  },
  {
    path: 'src/test/resources/config.properties',
    name: 'config.properties',
    layer: 'Build & Config',
    language: 'properties',
    summary: 'Externalized environment URLs, timeout thresholds, browser defaults, retry limits, and SMTP email report toggles.',
    content: `# Target E-Commerce Application Configuration
app.url=https://demo.shoppulse-store.example.com
app.env=qa
browser=chrome
headless=false

# Timeout Configuration (Seconds)
explicit.wait.seconds=15
page.load.timeout.seconds=30
implicit.wait.seconds=0

# Test Data & Reporting Paths
testdata.excel.path=src/test/resources/testdata/TestData.xlsx
reports.output.dir=reports/
screenshots.output.dir=screenshots/

# Retry & Execution Policy
max.retry.count=1

# Optional Email Report Configuration (Disabled by default for local runs)
email.report.enabled=false
email.smtp.host=smtp.gmail.com
email.smtp.port=587
email.sender=qa-automation@example.com
email.recipient=qa-lead@example.com
`,
  },
  {
    path: 'src/test/resources/log4j2.xml',
    name: 'log4j2.xml',
    layer: 'Build & Config',
    language: 'xml',
    summary: 'Log4j2 XML configuration routing structured logs to both console and daily rolling log files under logs/.',
    content: `<?xml version="1.0" encoding="UTF-8"?>
<Configuration status="WARN">
    <Properties>
        <Property name="LOG_PATTERN">%d{yyyy-MM-dd HH:mm:ss.SSS} [%t] %-5level %logger{36} - %msg%n</Property>
        <Property name="LOG_DIR">logs</Property>
    </Properties>

    <Appenders>
        <Console name="ConsoleAppender" target="SYSTEM_OUT">
            <PatternLayout pattern="\${LOG_PATTERN}"/>
        </Console>

        <RollingFile name="RollingFileAppender"
                     fileName="\${LOG_DIR}/shoppulse-automation.log"
                     filePattern="\${LOG_DIR}/archive/shoppulse-%d{yyyy-MM-dd}-%i.log.gz">
            <PatternLayout pattern="\${LOG_PATTERN}"/>
            <Policies>
                <TimeBasedTriggeringPolicy interval="1" modulate="true"/>
                <SizeBasedTriggeringPolicy size="10MB"/>
            </Policies>
            <DefaultRolloverStrategy max="14"/>
        </RollingFile>
    </Appenders>

    <Loggers>
        <Logger name="com.shoppulse" level="INFO" additivity="false">
            <AppenderRef ref="ConsoleAppender"/>
            <AppenderRef ref="RollingFileAppender"/>
        </Logger>

        <Root level="WARN">
            <AppenderRef ref="ConsoleAppender"/>
            <AppenderRef ref="RollingFileAppender"/>
        </Root>
    </Loggers>
</Configuration>
`,
  },
  {
    path: 'src/main/java/com/shoppulse/factory/DriverFactory.java',
    name: 'DriverFactory.java',
    layer: 'Base & Factory',
    language: 'java',
    summary: 'Thread-safe WebDriver factory using ThreadLocal<WebDriver> supporting Chrome, Firefox, Edge, and CI headless execution.',
    content: `package com.shoppulse.factory;

import com.shoppulse.utils.ConfigReader;
import com.shoppulse.utils.LoggerUtils;
import org.apache.logging.log4j.Logger;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.chrome.ChromeOptions;
import org.openqa.selenium.edge.EdgeDriver;
import org.openqa.selenium.edge.EdgeOptions;
import org.openqa.selenium.firefox.FirefoxDriver;
import org.openqa.selenium.firefox.FirefoxOptions;

import java.time.Duration;

/**
 * Thread-safe WebDriver Factory using ThreadLocal to guarantee isolated
 * browser sessions during parallel TestNG execution.
 */
public final class DriverFactory {

    private static final ThreadLocal<WebDriver> DRIVER_THREAD_LOCAL = new ThreadLocal<>();
    private static final Logger LOG = LoggerUtils.getLogger(DriverFactory.class);

    private DriverFactory() {
        // Prevent instantiation
    }

    public static WebDriver initDriver(String browserName) {
        String resolvedBrowser = resolveBrowser(browserName);
        boolean isHeadless = Boolean.parseBoolean(
                System.getProperty("headless", ConfigReader.getProperty("headless", "false"))
        );

        LOG.info("Initializing WebDriver | browser={} | headless={} | thread={}",
                resolvedBrowser, isHeadless, Thread.currentThread().getId());

        WebDriver driver;
        switch (resolvedBrowser.toLowerCase()) {
            case "firefox":
                FirefoxOptions firefoxOptions = new FirefoxOptions();
                if (isHeadless) {
                    firefoxOptions.addArguments("-headless");
                }
                firefoxOptions.addArguments("--width=1920", "--height=1080");
                driver = new FirefoxDriver(firefoxOptions);
                break;

            case "edge":
                EdgeOptions edgeOptions = new EdgeOptions();
                if (isHeadless) {
                    edgeOptions.addArguments("--headless=new");
                }
                edgeOptions.addArguments("--window-size=1920,1080");
                driver = new EdgeDriver(edgeOptions);
                break;

            case "chrome":
            default:
                ChromeOptions chromeOptions = new ChromeOptions();
                if (isHeadless) {
                    chromeOptions.addArguments("--headless=new");
                }
                chromeOptions.addArguments(
                        "--window-size=1920,1080",
                        "--disable-notifications",
                        "--disable-gpu",
                        "--no-sandbox",
                        "--disable-dev-shm-usage"
                );
                driver = new ChromeDriver(chromeOptions);
                break;
        }

        driver.manage().deleteAllCookies();
        driver.manage().window().maximize();

        long pageLoadTimeout = ConfigReader.getLongProperty("page.load.timeout.seconds", 30L);
        driver.manage().timeouts().pageLoadTimeout(Duration.ofSeconds(pageLoadTimeout));

        // Explicit waits are enforced via WaitUtils; implicit wait stays 0 to avoid compounded delays.
        long implicitWait = ConfigReader.getLongProperty("implicit.wait.seconds", 0L);
        driver.manage().timeouts().implicitlyWait(Duration.ofSeconds(implicitWait));

        DRIVER_THREAD_LOCAL.set(driver);
        return getDriver();
    }

    private static String resolveBrowser(String xmlBrowser) {
        String cliBrowser = System.getProperty("browser");
        if (cliBrowser != null && !cliBrowser.isBlank()) {
            return cliBrowser.trim();
        }
        if (xmlBrowser != null && !xmlBrowser.isBlank()) {
            return xmlBrowser.trim();
        }
        return ConfigReader.getProperty("browser", "chrome");
    }

    public static WebDriver getDriver() {
        WebDriver driver = DRIVER_THREAD_LOCAL.get();
        if (driver == null) {
            throw new IllegalStateException("WebDriver is not initialized for current thread: " + Thread.currentThread().getId());
        }
        return driver;
    }

    public static void quitDriver() {
        WebDriver driver = DRIVER_THREAD_LOCAL.get();
        if (driver != null) {
            try {
                LOG.info("Quitting WebDriver | thread={}", Thread.currentThread().getId());
                driver.quit();
            } finally {
                DRIVER_THREAD_LOCAL.remove();
            }
        }
    }
}
`,
  },
  {
    path: 'src/main/java/com/shoppulse/utils/ConfigReader.java',
    name: 'ConfigReader.java',
    layer: 'Utilities',
    language: 'java',
    summary: 'Singleton-loaded Properties handler with CLI system property override support and typed getters.',
    content: `package com.shoppulse.utils;

import java.io.FileInputStream;
import java.io.IOException;
import java.io.InputStream;
import java.util.Properties;

/**
 * Loads configuration from src/test/resources/config.properties and allows
 * JVM system properties (-Dkey=value) to override file values in CI/CD runs.
 */
public final class ConfigReader {

    private static final Properties PROPERTIES = new Properties();
    private static final String CONFIG_PATH = "src/test/resources/config.properties";

    static {
        try (InputStream input = new FileInputStream(CONFIG_PATH)) {
            PROPERTIES.load(input);
        } catch (IOException e) {
            throw new RuntimeException("Failed to load configuration file at: " + CONFIG_PATH, e);
        }
    }

    private ConfigReader() {
        // Utility class
    }

    public static String getProperty(String key) {
        String sysOverride = System.getProperty(key);
        if (sysOverride != null && !sysOverride.isBlank()) {
            return sysOverride.trim();
        }
        String value = PROPERTIES.getProperty(key);
        if (value == null) {
            throw new IllegalArgumentException("Missing required property key: " + key);
        }
        return value.trim();
    }

    public static String getProperty(String key, String defaultValue) {
        String sysOverride = System.getProperty(key);
        if (sysOverride != null && !sysOverride.isBlank()) {
            return sysOverride.trim();
        }
        return PROPERTIES.getProperty(key, defaultValue).trim();
    }

    public static long getLongProperty(String key, long defaultValue) {
        String raw = getProperty(key, String.valueOf(defaultValue));
        return Long.parseLong(raw);
    }

    public static int getIntProperty(String key, int defaultValue) {
        String raw = getProperty(key, String.valueOf(defaultValue));
        return Integer.parseInt(raw);
    }
}
`,
  },
  {
    path: 'src/main/java/com/shoppulse/utils/WaitUtils.java',
    name: 'WaitUtils.java',
    layer: 'Utilities',
    language: 'java',
    summary: 'Centralized Explicit & Fluent wait utility handling visibility, clickability, URL transitions, and stale elements.',
    content: `package com.shoppulse.utils;

import org.openqa.selenium.By;
import org.openqa.selenium.JavascriptExecutor;
import org.openqa.selenium.NoSuchElementException;
import org.openqa.selenium.StaleElementReferenceException;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.FluentWait;
import org.openqa.selenium.support.ui.WebDriverWait;

import java.time.Duration;

/**
 * Eliminates brittle Thread.sleep calls by providing deterministic Explicit
 * and Fluent wait conditions tuned to dynamic e-commerce DOM updates.
 */
public final class WaitUtils {

    private WaitUtils() {
        // Utility class
    }

    private static WebDriverWait buildWait(WebDriver driver) {
        long timeout = ConfigReader.getLongProperty("explicit.wait.seconds", 15L);
        return new WebDriverWait(driver, Duration.ofSeconds(timeout));
    }

    public static WebElement waitForVisibility(WebDriver driver, WebElement element) {
        return buildWait(driver)
                .ignoring(StaleElementReferenceException.class)
                .until(ExpectedConditions.visibilityOf(element));
    }

    public static WebElement waitForVisibility(WebDriver driver, By locator) {
        return buildWait(driver).until(ExpectedConditions.visibilityOfElementLocated(locator));
    }

    public static WebElement waitForClickability(WebDriver driver, WebElement element) {
        return buildWait(driver)
                .ignoring(StaleElementReferenceException.class)
                .until(ExpectedConditions.elementToBeClickable(element));
    }

    public static boolean waitForInvisibility(WebDriver driver, By locator) {
        return buildWait(driver).until(ExpectedConditions.invisibilityOfElementLocated(locator));
    }

    public static boolean waitForTextPresent(WebDriver driver, WebElement element, String expectedText) {
        return buildWait(driver).until(ExpectedConditions.textToBePresentInElement(element, expectedText));
    }

    public static boolean waitForUrlContains(WebDriver driver, String urlFragment) {
        return buildWait(driver).until(ExpectedConditions.urlContains(urlFragment));
    }

    public static void waitForPageLoadComplete(WebDriver driver) {
        buildWait(driver).until(webDriver ->
                "complete".equals(((JavascriptExecutor) webDriver).executeScript("return document.readyState")));
    }

    public static WebElement fluentWaitForElement(WebDriver driver, By locator, int timeoutSeconds, int pollingMillis) {
        FluentWait<WebDriver> fluentWait = new FluentWait<>(driver)
                .withTimeout(Duration.ofSeconds(timeoutSeconds))
                .pollingEvery(Duration.ofMillis(pollingMillis))
                .ignoring(NoSuchElementException.class)
                .ignoring(StaleElementReferenceException.class);
        return fluentWait.until(d -> d.findElement(locator));
    }
}
`,
  },
  {
    path: 'src/main/java/com/shoppulse/utils/ScreenshotUtils.java',
    name: 'ScreenshotUtils.java',
    layer: 'Utilities',
    language: 'java',
    summary: 'Captures PNG failure screenshots to disk and Base64 strings for self-contained Extent HTML reports.',
    content: `package com.shoppulse.utils;

import org.apache.commons.io.FileUtils;
import org.apache.logging.log4j.Logger;
import org.openqa.selenium.OutputType;
import org.openqa.selenium.TakesScreenshot;
import org.openqa.selenium.WebDriver;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.text.SimpleDateFormat;
import java.util.Date;

/**
 * Provides thread-safe screenshot capture for test failures and audit evidence.
 */
public final class ScreenshotUtils {

    private static final Logger LOG = LoggerUtils.getLogger(ScreenshotUtils.class);

    private ScreenshotUtils() {
        // Utility class
    }

    public static String captureScreenshot(WebDriver driver, String testName) {
        String timestamp = new SimpleDateFormat("yyyyMMdd_HHmmss_SSS").format(new Date());
        String dirPath = ConfigReader.getProperty("screenshots.output.dir", "screenshots/");
        String sanitizedName = testName.replaceAll("[^a-zA-Z0-9_-]", "_");
        String fileName = sanitizedName + "_" + timestamp + ".png";

        Path targetDir = Paths.get(dirPath);
        Path destination = targetDir.resolve(fileName);

        try {
            Files.createDirectories(targetDir);
            File srcFile = ((TakesScreenshot) driver).getScreenshotAs(OutputType.FILE);
            FileUtils.copyFile(srcFile, destination.toFile());
            LOG.info("Saved failure screenshot: {}", destination.toAbsolutePath());
            return destination.toString();
        } catch (IOException e) {
            LOG.error("Unable to save screenshot for test {}: {}", testName, e.getMessage());
            return "";
        }
    }

    public static String captureBase64Screenshot(WebDriver driver) {
        return ((TakesScreenshot) driver).getScreenshotAs(OutputType.BASE64);
    }
}
`,
  },
  {
    path: 'src/main/java/com/shoppulse/utils/ExcelUtils.java',
    name: 'ExcelUtils.java',
    layer: 'Utilities',
    language: 'java',
    summary: 'Apache POI .xlsx utility supporting thread-safe DataProvider Object[][] extraction, named column lookups, and result write-back.',
    content: `package com.shoppulse.utils;

import org.apache.logging.log4j.Logger;
import org.apache.poi.ss.usermodel.Cell;
import org.apache.poi.ss.usermodel.CellStyle;
import org.apache.poi.ss.usermodel.DataFormatter;
import org.apache.poi.ss.usermodel.FillPatternType;
import org.apache.poi.ss.usermodel.Font;
import org.apache.poi.ss.usermodel.IndexedColors;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.usermodel.Workbook;
import org.apache.poi.ss.usermodel.WorkbookFactory;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;

import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.util.LinkedHashMap;
import java.util.Map;

/**
 * Apache POI utility for reading test datasets and writing execution outcomes
 * back to Excel workbooks (.xlsx).
 */
public final class ExcelUtils {

    private static final Logger LOG = LoggerUtils.getLogger(ExcelUtils.class);
    private static final DataFormatter FORMATTER = new DataFormatter();

    private ExcelUtils() {
        // Utility class
    }

    /**
     * Reads all rows from a sheet as an array of Maps keyed by header column names,
     * wrapped as Object[][] for direct TestNG @DataProvider consumption.
     */
    public static Object[][] getSheetDataAsMaps(String excelPath, String sheetName) {
        try (FileInputStream fis = new FileInputStream(excelPath);
             Workbook workbook = WorkbookFactory.create(fis)) {

            Sheet sheet = workbook.getSheet(sheetName);
            if (sheet == null) {
                throw new IllegalArgumentException("Sheet '" + sheetName + "' not found in " + excelPath);
            }

            Row headerRow = sheet.getRow(0);
            if (headerRow == null) {
                return new Object[0][0];
            }

            int colCount = headerRow.getLastCellNum();
            int rowCount = sheet.getLastRowNum();
            Object[][] data = new Object[rowCount][1];

            for (int r = 1; r <= rowCount; r++) {
                Row currentRow = sheet.getRow(r);
                Map<String, String> rowMap = new LinkedHashMap<>();
                for (int c = 0; c < colCount; c++) {
                    String header = FORMATTER.formatCellValue(headerRow.getCell(c)).trim();
                    String value = currentRow != null
                            ? FORMATTER.formatCellValue(currentRow.getCell(c)).trim()
                            : "";
                    rowMap.put(header, value);
                }
                data[r - 1][0] = rowMap;
            }
            return data;
        } catch (IOException e) {
            LOG.error("Failed reading Excel sheet {} from {}: {}", sheetName, excelPath, e.getMessage());
            throw new RuntimeException("Excel read error", e);
        }
    }

    /**
     * Thread-safe write operation to record test execution status back into an Excel cell.
     */
    public static synchronized void writeCellResult(
            String excelPath, String sheetName, int rowIndex, int colIndex, String statusText) {

        File file = new File(excelPath);
        try (FileInputStream fis = new FileInputStream(file);
             Workbook workbook = new XSSFWorkbook(fis)) {

            Sheet sheet = workbook.getSheet(sheetName);
            if (sheet == null) {
                sheet = workbook.createSheet(sheetName);
            }

            Row row = sheet.getRow(rowIndex);
            if (row == null) {
                row = sheet.createRow(rowIndex);
            }

            Cell cell = row.getCell(colIndex);
            if (cell == null) {
                cell = row.createCell(colIndex);
            }
            cell.setCellValue(statusText);

            CellStyle style = workbook.createCellStyle();
            Font font = workbook.createFont();
            font.setBold(true);
            if ("PASS".equalsIgnoreCase(statusText)) {
                style.setFillForegroundColor(IndexedColors.LIGHT_GREEN.getIndex());
            } else if ("FAIL".equalsIgnoreCase(statusText)) {
                style.setFillForegroundColor(IndexedColors.ROSE.getIndex());
            } else {
                style.setFillForegroundColor(IndexedColors.LIGHT_YELLOW.getIndex());
            }
            style.setFillPattern(FillPatternType.SOLID_FOREGROUND);
            style.setFont(font);
            cell.setCellStyle(style);

            try (FileOutputStream fos = new FileOutputStream(file)) {
                workbook.write(fos);
            }
            LOG.info("Updated Excel [{}!R{}C{}] with status '{}'", sheetName, rowIndex, colIndex, statusText);
        } catch (IOException e) {
            LOG.error("Failed writing Excel result: {}", e.getMessage());
        }
    }
}
`,
  },
  {
    path: 'src/main/java/com/shoppulse/utils/ExtentReportManager.java',
    name: 'ExtentReportManager.java',
    layer: 'Utilities',
    language: 'java',
    summary: 'Singleton ExtentReports 5 SparkReporter setup with ThreadLocal<ExtentTest> for parallel-safe reporting.',
    content: `package com.shoppulse.utils;

import com.aventstack.extentreports.ExtentReports;
import com.aventstack.extentreports.ExtentTest;
import com.aventstack.extentreports.reporter.ExtentSparkReporter;
import com.aventstack.extentreports.reporter.configuration.Theme;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.text.SimpleDateFormat;
import java.util.Date;

/**
 * Manages the ExtentSparkReporter lifecycle and per-thread ExtentTest nodes.
 */
public final class ExtentReportManager {

    private static ExtentReports extentReports;
    private static String latestReportPath;
    private static final ThreadLocal<ExtentTest> TEST_THREAD_LOCAL = new ThreadLocal<>();

    private ExtentReportManager() {
        // Utility class
    }

    public static synchronized ExtentReports getExtentReports() {
        if (extentReports == null) {
            String outputDir = ConfigReader.getProperty("reports.output.dir", "reports/");
            String timestamp = new SimpleDateFormat("yyyyMMdd_HHmmss").format(new Date());
            Path reportDir = Paths.get(outputDir);
            try {
                Files.createDirectories(reportDir);
            } catch (IOException e) {
                throw new RuntimeException("Could not create reports directory", e);
            }

            latestReportPath = reportDir.resolve("ShopPulse_ExtentReport_" + timestamp + ".html").toString();
            ExtentSparkReporter spark = new ExtentSparkReporter(latestReportPath);
            spark.config().setTheme(Theme.STANDARD);
            spark.config().setDocumentTitle("ShopPulse E-Commerce Automation Report");
            spark.config().setReportName("Regression & End-to-End Test Execution");
            spark.config().setTimeStampFormat("MMM dd, yyyy HH:mm:ss");

            extentReports = new ExtentReports();
            extentReports.attachReporter(spark);
            extentReports.setSystemInfo("Application", "ShopPulse E-Commerce");
            extentReports.setSystemInfo("Environment", ConfigReader.getProperty("app.env", "qa").toUpperCase());
            extentReports.setSystemInfo("Browser", ConfigReader.getProperty("browser", "chrome"));
            extentReports.setSystemInfo("OS", System.getProperty("os.name"));
            extentReports.setSystemInfo("Java Version", System.getProperty("java.version"));
        }
        return extentReports;
    }

    public static void setTest(ExtentTest test) {
        TEST_THREAD_LOCAL.set(test);
    }

    public static ExtentTest getTest() {
        return TEST_THREAD_LOCAL.get();
    }

    public static void removeTest() {
        TEST_THREAD_LOCAL.remove();
    }

    public static String getLatestReportPath() {
        return latestReportPath;
    }
}
`,
  },
  {
    path: 'src/main/java/com/shoppulse/utils/EmailReportUtils.java',
    name: 'EmailReportUtils.java',
    layer: 'Utilities',
    language: 'java',
    summary: 'Dispatches post-execution Extent HTML report attachments via SMTP when enabled in CI/CD.',
    content: `package com.shoppulse.utils;

import jakarta.mail.Authenticator;
import jakarta.mail.Message;
import jakarta.mail.MessagingException;
import jakarta.mail.Multipart;
import jakarta.mail.PasswordAuthentication;
import jakarta.mail.Session;
import jakarta.mail.Transport;
import jakarta.mail.internet.InternetAddress;
import jakarta.mail.internet.MimeBodyPart;
import jakarta.mail.internet.MimeMessage;
import jakarta.mail.internet.MimeMultipart;
import org.apache.logging.log4j.Logger;

import java.io.File;
import java.io.IOException;
import java.util.Properties;

/**
 * Sends the generated Extent HTML report to stakeholders after suite completion.
 * Credentials are read strictly from environment variables (SMTP_USER / SMTP_PASS).
 */
public final class EmailReportUtils {

    private static final Logger LOG = LoggerUtils.getLogger(EmailReportUtils.class);

    private EmailReportUtils() {
        // Utility class
    }

    public static void sendExecutionReport(String reportFilePath, int passed, int failed, int skipped) {
        boolean enabled = Boolean.parseBoolean(ConfigReader.getProperty("email.report.enabled", "false"));
        if (!enabled || reportFilePath == null || reportFilePath.isBlank()) {
            LOG.info("Email report dispatch skipped (disabled or empty report path).");
            return;
        }

        String host = ConfigReader.getProperty("email.smtp.host");
        String port = ConfigReader.getProperty("email.smtp.port");
        String sender = ConfigReader.getProperty("email.sender");
        String recipient = ConfigReader.getProperty("email.recipient");
        String username = System.getenv("SMTP_USER");
        String password = System.getenv("SMTP_PASS");

        if (username == null || password == null) {
            LOG.warn("SMTP_USER or SMTP_PASS environment variables are unset. Skipping email dispatch.");
            return;
        }

        Properties mailProps = new Properties();
        mailProps.put("mail.smtp.auth", "true");
        mailProps.put("mail.smtp.starttls.enable", "true");
        mailProps.put("mail.smtp.host", host);
        mailProps.put("mail.smtp.port", port);

        Session session = Session.getInstance(mailProps, new Authenticator() {
            @Override
            protected PasswordAuthentication getPasswordAuthentication() {
                return new PasswordAuthentication(username, password);
            }
        });

        try {
            Message message = new MimeMessage(session);
            message.setFrom(new InternetAddress(sender));
            message.setRecipients(Message.RecipientType.TO, InternetAddress.parse(recipient));
            message.setSubject(String.format(
                    "[ShopPulse QA] Suite Summary: %d Passed | %d Failed | %d Skipped", passed, failed, skipped));

            MimeBodyPart textBody = new MimeBodyPart();
            textBody.setText(String.format(
                    "Automated E-Commerce Regression Execution Completed.%n%nPassed: %d%nFailed: %d%nSkipped: %d%n%nSee attached Extent HTML report for step logs and failure screenshots.",
                    passed, failed, skipped));

            MimeBodyPart attachment = new MimeBodyPart();
            attachment.attachFile(new File(reportFilePath));

            Multipart multipart = new MimeMultipart();
            multipart.addBodyPart(textBody);
            multipart.addBodyPart(attachment);

            message.setContent(multipart);
            Transport.send(message);
            LOG.info("Execution report emailed successfully to {}", recipient);
        } catch (MessagingException | IOException e) {
            LOG.error("Failed to dispatch execution email report: {}", e.getMessage(), e);
        }
    }
}
`,
  },
  {
    path: 'src/main/java/com/shoppulse/utils/LoggerUtils.java',
    name: 'LoggerUtils.java',
    layer: 'Utilities',
    language: 'java',
    summary: 'Centralized Log4j2 Logger provider ensuring consistent class-scoped logging across pages and tests.',
    content: `package com.shoppulse.utils;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

/**
 * Factory wrapper over Log4j2 LogManager for uniform structured logging.
 */
public final class LoggerUtils {

    private LoggerUtils() {
        // Utility class
    }

    public static Logger getLogger(Class<?> clazz) {
        return LogManager.getLogger(clazz);
    }
}
`,
  },
];
