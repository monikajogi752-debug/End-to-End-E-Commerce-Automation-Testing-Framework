import { ProjectFile } from '../types/framework';

export const PROJECT_FILES_PART_2: ProjectFile[] = [
  {
    path: 'src/main/java/com/shoppulse/pages/BasePage.java',
    name: 'BasePage.java',
    layer: 'Page Objects',
    language: 'java',
    summary: 'Abstract parent Page Object initializing PageFactory elements and wrapping resilient click, type, select, and JS scroll interactions.',
    content: `package com.shoppulse.pages;

import com.shoppulse.utils.LoggerUtils;
import com.shoppulse.utils.WaitUtils;
import org.apache.logging.log4j.Logger;
import org.openqa.selenium.JavascriptExecutor;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.PageFactory;
import org.openqa.selenium.support.ui.Select;

/**
 * Base class inherited by every Page Object to enforce explicit waits,
 * eliminate code duplication, and log UI interactions.
 */
public abstract class BasePage {

    protected final WebDriver driver;
    protected final Logger log;

    protected BasePage(WebDriver driver) {
        this.driver = driver;
        this.log = LoggerUtils.getLogger(this.getClass());
        PageFactory.initElements(driver, this);
    }

    protected void click(WebElement element, String elementName) {
        WaitUtils.waitForClickability(driver, element).click();
        log.info("Clicked '{}'", elementName);
    }

    protected void jsClick(WebElement element, String elementName) {
        WaitUtils.waitForVisibility(driver, element);
        ((JavascriptExecutor) driver).executeScript("arguments[0].click();", element);
        log.info("JS Clicked '{}'", elementName);
    }

    protected void type(WebElement element, String text, String fieldName) {
        WebElement visible = WaitUtils.waitForVisibility(driver, element);
        visible.clear();
        visible.sendKeys(text);
        log.info("Entered text into '{}'", fieldName);
    }

    protected void typeSensitive(WebElement element, String secret, String fieldName) {
        WebElement visible = WaitUtils.waitForVisibility(driver, element);
        visible.clear();
        visible.sendKeys(secret);
        log.info("Entered masked value into '{}'", fieldName);
    }

    protected String getText(WebElement element) {
        return WaitUtils.waitForVisibility(driver, element).getText().trim();
    }

    protected boolean isDisplayed(WebElement element) {
        try {
            return WaitUtils.waitForVisibility(driver, element).isDisplayed();
        } catch (Exception e) {
            return false;
        }
    }

    protected void selectByVisibleText(WebElement dropdown, String visibleText, String fieldName) {
        WebElement visible = WaitUtils.waitForVisibility(driver, dropdown);
        new Select(visible).selectByVisibleText(visibleText);
        log.info("Selected '{}' from '{}'", visibleText, fieldName);
    }

    protected void scrollIntoView(WebElement element) {
        ((JavascriptExecutor) driver).executeScript(
                "arguments[0].scrollIntoView({behavior: 'instant', block: 'center'});", element);
    }

    public String getPageTitle() {
        return driver.getTitle();
    }

    public String getCurrentUrl() {
        return driver.getCurrentUrl();
    }
}
`,
  },
  {
    path: 'src/main/java/com/shoppulse/pages/HeaderComponent.java',
    name: 'HeaderComponent.java',
    layer: 'Page Objects',
    language: 'java',
    summary: 'Shared site navigation component managing product search, cart badge count, account menu, and user logout.',
    content: `package com.shoppulse.pages;

import com.shoppulse.utils.WaitUtils;
import org.openqa.selenium.Keys;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.FindBy;

/**
 * Reusable Top Navigation component shared across all e-commerce storefront pages.
 */
public class HeaderComponent extends BasePage {

    @FindBy(id = "header-search-input")
    private WebElement searchInput;

    @FindBy(id = "header-search-submit")
    private WebElement searchButton;

    @FindBy(css = "[data-testid='cart-link']")
    private WebElement cartLink;

    @FindBy(css = "[data-testid='cart-badge-count']")
    private WebElement cartBadgeCount;

    @FindBy(id = "account-menu-toggle")
    private WebElement accountMenuToggle;

    @FindBy(css = "[data-testid='nav-login-link']")
    private WebElement loginLink;

    @FindBy(css = "[data-testid='nav-register-link']")
    private WebElement registerLink;

    @FindBy(css = "[data-testid='nav-logout-btn']")
    private WebElement logoutButton;

    @FindBy(css = "[data-testid='logged-in-username']")
    private WebElement loggedInUsername;

    public HeaderComponent(WebDriver driver) {
        super(driver);
    }

    public SearchResultsPage searchProduct(String keyword) {
        type(searchInput, keyword, "Header Search Input");
        click(searchButton, "Header Search Submit");
        WaitUtils.waitForUrlContains(driver, "search");
        return new SearchResultsPage(driver);
    }

    public SearchResultsPage searchProductWithEnter(String keyword) {
        type(searchInput, keyword + Keys.ENTER, "Header Search Input");
        WaitUtils.waitForUrlContains(driver, "search");
        return new SearchResultsPage(driver);
    }

    public CartPage openCart() {
        click(cartLink, "Header Cart Link");
        return new CartPage(driver);
    }

    public int getCartBadgeQuantity() {
        String raw = getText(cartBadgeCount);
        return raw.isBlank() ? 0 : Integer.parseInt(raw.replaceAll("[^0-9]", ""));
    }

    public LoginPage navigateToLogin() {
        click(accountMenuToggle, "Account Menu");
        click(loginLink, "Login Link");
        return new LoginPage(driver);
    }

    public RegisterPage navigateToRegister() {
        click(accountMenuToggle, "Account Menu");
        click(registerLink, "Register Link");
        return new RegisterPage(driver);
    }

    public boolean isUserLoggedIn() {
        return isDisplayed(loggedInUsername);
    }

    public String getLoggedInUserDisplay() {
        return getText(loggedInUsername);
    }

    public LoginPage logout() {
        click(accountMenuToggle, "Account Menu");
        click(logoutButton, "Logout Button");
        WaitUtils.waitForUrlContains(driver, "login");
        return new LoginPage(driver);
    }
}
`,
  },
  {
    path: 'src/main/java/com/shoppulse/pages/RegisterPage.java',
    name: 'RegisterPage.java',
    layer: 'Page Objects',
    language: 'java',
    summary: 'User Registration Page Object handling account creation, newsletter opt-in, terms consent, and validation banners.',
    content: `package com.shoppulse.pages;

import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.FindBy;

/**
 * Page Object for Module 01: User Registration (/register).
 */
public class RegisterPage extends BasePage {

    @FindBy(id = "reg-firstname")
    private WebElement firstNameInput;

    @FindBy(id = "reg-lastname")
    private WebElement lastNameInput;

    @FindBy(id = "reg-email")
    private WebElement emailInput;

    @FindBy(id = "reg-phone")
    private WebElement phoneInput;

    @FindBy(id = "reg-password")
    private WebElement passwordInput;

    @FindBy(id = "reg-confirm-password")
    private WebElement confirmPasswordInput;

    @FindBy(id = "reg-terms-checkbox")
    private WebElement termsCheckbox;

    @FindBy(id = "reg-submit-btn")
    private WebElement registerSubmitButton;

    @FindBy(css = "[data-testid='registration-success-banner']")
    private WebElement successBanner;

    @FindBy(css = "[data-testid='registration-error-banner']")
    private WebElement errorBanner;

    public RegisterPage(WebDriver driver) {
        super(driver);
    }

    public RegisterPage fillRegistrationForm(
            String firstName, String lastName, String email, String phone, String password, String confirmPassword) {
        type(firstNameInput, firstName, "First Name");
        type(lastNameInput, lastName, "Last Name");
        type(emailInput, email, "Email");
        type(phoneInput, phone, "Phone Number");
        typeSensitive(passwordInput, password, "Password");
        typeSensitive(confirmPasswordInput, confirmPassword, "Confirm Password");
        return this;
    }

    public RegisterPage acceptTermsIfUnchecked() {
        if (!termsCheckbox.isSelected()) {
            click(termsCheckbox, "Terms & Conditions Checkbox");
        }
        return this;
    }

    public void submitRegistration() {
        click(registerSubmitButton, "Create Account Button");
    }

    public boolean isRegistrationSuccessful() {
        return isDisplayed(successBanner);
    }

    public String getSuccessMessage() {
        return getText(successBanner);
    }

    public String getErrorMessage() {
        return getText(errorBanner);
    }
}
`,
  },
  {
    path: 'src/main/java/com/shoppulse/pages/LoginPage.java',
    name: 'LoginPage.java',
    layer: 'Page Objects',
    language: 'java',
    summary: 'Login Page Object encapsulating credential submission, remember-me toggle, and invalid credential alerts.',
    content: `package com.shoppulse.pages;

import com.shoppulse.utils.WaitUtils;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.FindBy;

/**
 * Page Object for Module 02 & 09: User Authentication & Post-Logout Landing (/login).
 */
public class LoginPage extends BasePage {

    @FindBy(id = "login-email")
    private WebElement emailInput;

    @FindBy(id = "login-password")
    private WebElement passwordInput;

    @FindBy(id = "remember-me-checkbox")
    private WebElement rememberMeCheckbox;

    @FindBy(id = "login-submit-btn")
    private WebElement loginButton;

    @FindBy(css = "[data-testid='login-error-alert']")
    private WebElement loginErrorAlert;

    @FindBy(css = "[data-testid='login-heading']")
    private WebElement loginHeading;

    public LoginPage(WebDriver driver) {
        super(driver);
    }

    public HeaderComponent loginWithValidCredentials(String email, String password) {
        enterCredentials(email, password);
        click(loginButton, "Sign In Button");
        WaitUtils.waitForPageLoadComplete(driver);
        return new HeaderComponent(driver);
    }

    public LoginPage loginExpectingError(String email, String password) {
        enterCredentials(email, password);
        click(loginButton, "Sign In Button");
        return this;
    }

    private void enterCredentials(String email, String password) {
        type(emailInput, email, "Login Email");
        typeSensitive(passwordInput, password, "Login Password");
    }

    public boolean isErrorDisplayed() {
        return isDisplayed(loginErrorAlert);
    }

    public String getErrorText() {
        return getText(loginErrorAlert);
    }

    public boolean isAtLoginPage() {
        return isDisplayed(loginHeading) && getCurrentUrl().contains("login");
    }
}
`,
  },
  {
    path: 'src/main/java/com/shoppulse/pages/SearchResultsPage.java',
    name: 'SearchResultsPage.java',
    layer: 'Page Objects',
    language: 'java',
    summary: 'Product Search Page Object with dynamic catalog grid, price sorting, category filtering, and empty-state checks.',
    content: `package com.shoppulse.pages;

import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.FindBy;

import java.util.List;
import java.util.stream.Collectors;

/**
 * Page Object for Module 03: Product Search & Catalog Filtering (/search).
 */
public class SearchResultsPage extends BasePage {

    @FindBy(css = "[data-testid='product-card-title']")
    private List<WebElement> productTitles;

    @FindBy(css = "[data-testid='product-card-price']")
    private List<WebElement> productPrices;

    @FindBy(id = "sort-dropdown")
    private WebElement sortDropdown;

    @FindBy(css = "[data-testid='empty-search-state']")
    private WebElement emptyStateBanner;

    @FindBy(css = "[data-testid='search-result-count']")
    private WebElement resultCountLabel;

    public SearchResultsPage(WebDriver driver) {
        super(driver);
    }

    public int getDisplayedProductCount() {
        return productTitles.size();
    }

    public List<String> getAllProductTitles() {
        return productTitles.stream()
                .map(el -> el.getText().trim())
                .collect(Collectors.toList());
    }

    public List<Double> getAllProductPrices() {
        return productPrices.stream()
                .map(el -> Double.parseDouble(el.getText().replaceAll("[^0-9.]", "")))
                .collect(Collectors.toList());
    }

    public SearchResultsPage sortBy(String sortOptionLabel) {
        selectByVisibleText(sortDropdown, sortOptionLabel, "Sort By Dropdown");
        return this;
    }

    public ProductDetailsPage selectProductByName(String exactOrPartialName) {
        for (WebElement titleEl : productTitles) {
            if (titleEl.getText().trim().toLowerCase().contains(exactOrPartialName.toLowerCase())) {
                scrollIntoView(titleEl);
                click(titleEl, "Product Card: " + titleEl.getText());
                return new ProductDetailsPage(driver);
            }
        }
        throw new IllegalArgumentException("Product not found in search results: " + exactOrPartialName);
    }

    public void filterByCategory(String categoryName) {
        By categoryCheckbox = By.xpath("//label[contains(normalize-space(),'" + categoryName + "')]/input[@type='checkbox']");
        WebElement checkbox = driver.findElement(categoryCheckbox);
        click(checkbox, "Category Filter: " + categoryName);
    }

    public boolean isEmptyStateDisplayed() {
        return isDisplayed(emptyStateBanner);
    }

    public String getResultCountSummary() {
        return getText(resultCountLabel);
    }
}
`,
  },
  {
    path: 'src/main/java/com/shoppulse/pages/ProductDetailsPage.java',
    name: 'ProductDetailsPage.java',
    layer: 'Page Objects',
    language: 'java',
    summary: 'Product Details Page Object verifying SKU, stock availability, variant/quantity selection, and Add to Cart confirmation.',
    content: `package com.shoppulse.pages;

import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.FindBy;

/**
 * Page Object for Module 04 & 05: Product Details & Add to Cart (/product/*).
 */
public class ProductDetailsPage extends BasePage {

    @FindBy(css = "[data-testid='pdp-title']")
    private WebElement productTitle;

    @FindBy(css = "[data-testid='pdp-price']")
    private WebElement productPrice;

    @FindBy(css = "[data-testid='pdp-sku']")
    private WebElement productSku;

    @FindBy(css = "[data-testid='pdp-stock-status']")
    private WebElement stockStatus;

    @FindBy(id = "pdp-variant-select")
    private WebElement variantDropdown;

    @FindBy(id = "pdp-qty-input")
    private WebElement quantityInput;

    @FindBy(id = "pdp-add-to-cart-btn")
    private WebElement addToCartButton;

    @FindBy(css = "[data-testid='added-to-cart-toast']")
    private WebElement addedToCartToast;

    @FindBy(css = "[data-testid='view-cart-cta']")
    private WebElement viewCartButton;

    public ProductDetailsPage(WebDriver driver) {
        super(driver);
    }

    public String getProductTitle() {
        return getText(productTitle);
    }

    public double getUnitPrice() {
        return Double.parseDouble(getText(productPrice).replaceAll("[^0-9.]", ""));
    }

    public String getSku() {
        return getText(productSku);
    }

    public boolean isInStock() {
        return getText(stockStatus).toLowerCase().contains("in stock");
    }

    public ProductDetailsPage selectVariant(String variantName) {
        if (variantName != null && !variantName.isBlank()) {
            selectByVisibleText(variantDropdown, variantName, "Product Variant");
        }
        return this;
    }

    public ProductDetailsPage setQuantity(int quantity) {
        type(quantityInput, String.valueOf(quantity), "Product Quantity");
        return this;
    }

    public ProductDetailsPage addToCart() {
        click(addToCartButton, "Add to Cart Button");
        return this;
    }

    public boolean isAddedToCartToastVisible() {
        return isDisplayed(addedToCartToast);
    }

    public CartPage clickViewCart() {
        click(viewCartButton, "View Cart CTA");
        return new CartPage(driver);
    }
}
`,
  },
  {
    path: 'src/main/java/com/shoppulse/pages/CartPage.java',
    name: 'CartPage.java',
    layer: 'Page Objects',
    language: 'java',
    summary: 'Shopping Cart Page Object supporting line-item quantity updates, item removal, promo code validation, and subtotal recalculation.',
    content: `package com.shoppulse.pages;

import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.FindBy;

import java.util.List;

/**
 * Page Object for Module 06: Cart Management & Quantity Updates (/cart).
 */
public class CartPage extends BasePage {

    @FindBy(css = "[data-testid='cart-line-item']")
    private List<WebElement> cartItems;

    @FindBy(css = "[data-testid='cart-subtotal']")
    private WebElement cartSubtotal;

    @FindBy(id = "promo-code-input")
    private WebElement promoCodeInput;

    @FindBy(id = "apply-promo-btn")
    private WebElement applyPromoButton;

    @FindBy(css = "[data-testid='promo-feedback']")
    private WebElement promoFeedback;

    @FindBy(id = "proceed-to-checkout-btn")
    private WebElement proceedToCheckoutButton;

    @FindBy(css = "[data-testid='empty-cart-message']")
    private WebElement emptyCartMessage;

    public CartPage(WebDriver driver) {
        super(driver);
    }

    public int getCartLineItemCount() {
        return cartItems.size();
    }

    public CartPage updateItemQuantity(int itemIndexZeroBased, int newQuantity) {
        WebElement row = cartItems.get(itemIndexZeroBased);
        WebElement qtyInput = row.findElement(By.cssSelector("input[data-testid='cart-item-qty']"));
        WebElement updateBtn = row.findElement(By.cssSelector("button[data-testid='cart-item-update-btn']"));
        type(qtyInput, String.valueOf(newQuantity), "Cart Item Quantity #" + itemIndexZeroBased);
        click(updateBtn, "Update Quantity Button");
        return this;
    }

    public CartPage removeItem(int itemIndexZeroBased) {
        WebElement row = cartItems.get(itemIndexZeroBased);
        WebElement removeBtn = row.findElement(By.cssSelector("button[data-testid='cart-item-remove-btn']"));
        click(removeBtn, "Remove Cart Item #" + itemIndexZeroBased);
        return this;
    }

    public CartPage applyPromoCode(String code) {
        type(promoCodeInput, code, "Promo Code Input");
        click(applyPromoButton, "Apply Promo Button");
        return this;
    }

    public String getPromoFeedback() {
        return getText(promoFeedback);
    }

    public double getSubtotalAmount() {
        return Double.parseDouble(getText(cartSubtotal).replaceAll("[^0-9.]", ""));
    }

    public boolean isCartEmpty() {
        return isDisplayed(emptyCartMessage);
    }

    public CheckoutPage proceedToCheckout() {
        click(proceedToCheckoutButton, "Proceed to Checkout Button");
        return new CheckoutPage(driver);
    }
}
`,
  },
  {
    path: 'src/main/java/com/shoppulse/pages/CheckoutPage.java',
    name: 'CheckoutPage.java',
    layer: 'Page Objects',
    language: 'java',
    summary: 'Multi-step Checkout Page Object managing shipping address entry, shipping tier selection, payment details, and order submission.',
    content: `package com.shoppulse.pages;

import com.shoppulse.utils.WaitUtils;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.FindBy;

/**
 * Page Object for Module 07: Multi-Step Checkout Process (/checkout).
 */
public class CheckoutPage extends BasePage {

    @FindBy(id = "shipping-fullname")
    private WebElement fullNameInput;

    @FindBy(id = "shipping-address1")
    private WebElement addressLine1Input;

    @FindBy(id = "shipping-city")
    private WebElement cityInput;

    @FindBy(id = "shipping-state")
    private WebElement stateDropdown;

    @FindBy(id = "shipping-zip")
    private WebElement postalCodeInput;

    @FindBy(id = "shipping-country")
    private WebElement countryDropdown;

    @FindBy(id = "delivery-express-radio")
    private WebElement expressShippingRadio;

    @FindBy(id = "delivery-standard-radio")
    private WebElement standardShippingRadio;

    @FindBy(id = "payment-card-number")
    private WebElement cardNumberInput;

    @FindBy(id = "payment-card-expiry")
    private WebElement cardExpiryInput;

    @FindBy(id = "payment-card-cvv")
    private WebElement cardCvvInput;

    @FindBy(css = "[data-testid='checkout-grand-total']")
    private WebElement grandTotalLabel;

    @FindBy(id = "place-order-btn")
    private WebElement placeOrderButton;

    @FindBy(css = "[data-testid='checkout-validation-error']")
    private WebElement validationError;

    public CheckoutPage(WebDriver driver) {
        super(driver);
    }

    public CheckoutPage enterShippingAddress(
            String fullName, String address1, String city, String state, String postalCode, String country) {
        type(fullNameInput, fullName, "Shipping Full Name");
        type(addressLine1Input, address1, "Shipping Address Line 1");
        type(cityInput, city, "Shipping City");
        selectByVisibleText(stateDropdown, state, "Shipping State");
        type(postalCodeInput, postalCode, "Shipping Postal Code");
        selectByVisibleText(countryDropdown, country, "Shipping Country");
        return this;
    }

    public CheckoutPage selectShippingMethod(boolean express) {
        if (express) {
            click(expressShippingRadio, "Express Shipping Option");
        } else {
            click(standardShippingRadio, "Standard Shipping Option");
        }
        return this;
    }

    public CheckoutPage enterPaymentDetails(String cardNumber, String expiry, String cvv) {
        typeSensitive(cardNumberInput, cardNumber, "Card Number");
        type(cardExpiryInput, expiry, "Card Expiry");
        typeSensitive(cardCvvInput, cvv, "Card CVV");
        return this;
    }

    public double getGrandTotal() {
        return Double.parseDouble(getText(grandTotalLabel).replaceAll("[^0-9.]", ""));
    }

    public OrderConfirmationPage placeOrder() {
        scrollIntoView(placeOrderButton);
        click(placeOrderButton, "Place Order Button");
        WaitUtils.waitForUrlContains(driver, "order-confirmation");
        return new OrderConfirmationPage(driver);
    }

    public CheckoutPage attemptPlaceOrderExpectingValidationError() {
        scrollIntoView(placeOrderButton);
        click(placeOrderButton, "Place Order Button");
        return this;
    }

    public String getValidationError() {
        return getText(validationError);
    }
}
`,
  },
  {
    path: 'src/main/java/com/shoppulse/pages/OrderConfirmationPage.java',
    name: 'OrderConfirmationPage.java',
    layer: 'Page Objects',
    language: 'java',
    summary: 'Order Confirmation Page Object verifying order ID generation, itemized summary, and post-purchase navigation.',
    content: `package com.shoppulse.pages;

import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.FindBy;

/**
 * Page Object for Module 08: Order Confirmation & Receipt (/order-confirmation).
 */
public class OrderConfirmationPage extends BasePage {

    @FindBy(css = "[data-testid='order-confirmation-heading']")
    private WebElement confirmationHeading;

    @FindBy(css = "[data-testid='order-reference-id']")
    private WebElement orderReferenceId;

    @FindBy(css = "[data-testid='order-total-paid']")
    private WebElement orderTotalPaid;

    @FindBy(css = "[data-testid='continue-shopping-btn']")
    private WebElement continueShoppingButton;

    public OrderConfirmationPage(WebDriver driver) {
        super(driver);
    }

    public boolean isOrderConfirmed() {
        return isDisplayed(confirmationHeading)
                && getText(confirmationHeading).toLowerCase().contains("confirmed");
    }

    public String getOrderId() {
        return getText(orderReferenceId);
    }

    public double getTotalPaid() {
        return Double.parseDouble(getText(orderTotalPaid).replaceAll("[^0-9.]", ""));
    }

    public HeaderComponent continueShopping() {
        click(continueShoppingButton, "Continue Shopping Button");
        return new HeaderComponent(driver);
    }
}
`,
  },
];
