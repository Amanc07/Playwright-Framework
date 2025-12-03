import { Page, Locator, expect } from '@playwright/test';

export interface InteractionOptions {
    timeout?: number;
    force?: boolean;
    delay?: number;
    waitUntil?: 'load' | 'domcontentloaded' | 'networkidle' | 'commit';
}

export class InteractionUtils {
    private page: Page;
    private readonly DEFAULT_TIMEOUT = 10000;
    private readonly DEFAULT_DELAY = 50;

    constructor(page: Page) {
        this.page = page;
    }

    /**
     * Navigate to a URL
     */
    async navigateTo(url: string, options: Pick<InteractionOptions, 'waitUntil'> = {}) {
        //need to wait if any page is loading already
        await this.page.waitForLoadState('load');
        await this.page.goto(url, {
            waitUntil: options.waitUntil || 'networkidle'
        });
    }

    /**
     * Get current page URL
     */
    async getCurrentUrl(): Promise<string> {
        await this.page.waitForLoadState('load');
        return this.page.url();
    }

    /**
     * Click on an element
     */
    async click(locator: Locator | string, options: Pick<InteractionOptions, 'timeout' | 'force'> = {}) {
        const targetLocator = this.getLocator(locator);
        await targetLocator.click({
            timeout: options.timeout || this.DEFAULT_TIMEOUT,
            force: options.force || false
        });
    }

    /**
     * Fill text into an input field
     */
    async fill(locator: Locator | string, text: string, options: Pick<InteractionOptions, 'timeout'> = {}) {
        const targetLocator = this.getLocator(locator);
        await targetLocator.fill(text, {
            timeout: options.timeout || this.DEFAULT_TIMEOUT
        });
    }

    /**
     * Hover over an element
     */
    async hover(locator: Locator | string, options: Pick<InteractionOptions, 'timeout'> = {}) {
        const targetLocator = this.getLocator(locator);
        await targetLocator.hover({
            timeout: options.timeout || this.DEFAULT_TIMEOUT
        });
    }

    /**
     * Type text with keyboard simulation
     */
    async type(locator: Locator | string, text: string, options: Pick<InteractionOptions, 'delay' | 'timeout'> = {}) {
        const targetLocator = this.getLocator(locator);
        await targetLocator.type(text, {
            delay: options.delay || this.DEFAULT_DELAY,
            timeout: options.timeout || this.DEFAULT_TIMEOUT
        });
    }

    /**
     * Get text content of an element
     */
    async getText(locator: Locator | string, options: Pick<InteractionOptions, 'timeout'> = {}): Promise<string> {
        const targetLocator = this.getLocator(locator);
        return await targetLocator.textContent({
            timeout: options.timeout || this.DEFAULT_TIMEOUT
        }) || '';
    }

    /*
     * Check if element is visible
     */
    async isVisible(locator: Locator | string, options: Pick<InteractionOptions, 'timeout'> = {}): Promise<boolean> {
        const targetLocator = this.getLocator(locator);
        try {
            return await targetLocator.isVisible({
                timeout: options.timeout || 5000
            });
        } catch {
            return false;
        }
    }

    /*
     * Wait till network idle
     */
    async waitForNetworkIdle(){
        await this.page.waitForLoadState('networkidle');
    }

    /**
     * Wait for element to be visible
     */
    async waitForVisible(locator: Locator | string, options: Pick<InteractionOptions, 'timeout'> = {}) {
        const targetLocator = this.getLocator(locator);
        await targetLocator.waitFor({
            state: 'visible',
            timeout: options.timeout || this.DEFAULT_TIMEOUT
        });
    }

    /**
     * Wait for element to be hidden
     */
    async waitForHidden(locator: Locator | string, options: Pick<InteractionOptions, 'timeout'> = {}) {
        const targetLocator = this.getLocator(locator);
        await targetLocator.waitFor({
            state: 'hidden',
            timeout: options.timeout || this.DEFAULT_TIMEOUT
        });
    }

    /**
     * Select dropdown option
     */
    async selectOption(locator: Locator | string, value: string, options: Pick<InteractionOptions, 'timeout'> = {}) {
        const targetLocator = this.getLocator(locator);
        await targetLocator.selectOption(value, {
            timeout: options.timeout || this.DEFAULT_TIMEOUT
        });
    }

    /**
     * Check if element is enabled
     */
    async isEnabled(locator: Locator | string, options: Pick<InteractionOptions, 'timeout'> = {}): Promise<boolean> {
        const targetLocator = this.getLocator(locator);
        try {
            return await targetLocator.isEnabled({
                timeout: options.timeout || 5000
            });
        } catch {
            return false;
        }
    }

    /**
     * Get element count
     */
    async getCount(locator: Locator | string): Promise<number> {
        const targetLocator = this.getLocator(locator);
        return await targetLocator.count();
    }

    /**
     * Assert that URL contains expected text
     */
    async assertUrlContains(expectedText: string) {
        await expect(this.page).toHaveURL(new RegExp(`.*${expectedText}`));
    }

    /**
     * Assert that element is visible
     */
    async assertElementVisible(locator: Locator | string) {
        const targetLocator = this.getLocator(locator);
        await expect(targetLocator).toBeVisible();
    }

    /**
     * Assert that element contains text
     */
    async assertElementContainsText(locator: Locator | string, expectedText: string) {
        const targetLocator = this.getLocator(locator);
        await expect(targetLocator).toContainText(expectedText);
    }

    async assertElementNotContainsText(locator: Locator | string, text: string) {
    const targetLocator = this.getLocator(locator);
    await expect(targetLocator).not.toContainText(text);
}


    /**
     * Assert that element has exact text
     */
    async assertElementHasText(locator: Locator | string, expectedText: string) {
        const targetLocator = this.getLocator(locator);
        await expect(targetLocator).toHaveText(expectedText);
    }

    /**
     * Assert that element is hidden
     */
    async assertElementHidden(locator: Locator | string) {
        const targetLocator = this.getLocator(locator);
        await expect(targetLocator).toBeHidden();
    }

    /**
     * Assert that element has two equal strings
     */
    async assertStringsEqual(actual: string, expected: string, message?: string) {
    expect(actual.trim(), message || `Expected "${actual}" to equal "${expected}"`)
        .toBe(expected.trim());
}

    /**
     * Helper method to get locator from string or Locator object
     */
    private getLocator(locator: Locator | string): Locator {
        return typeof locator === 'string' ? this.page.locator(locator) : locator;
    }
    

    /**
     * Helper method to get locator from string or Locator object
     */
    async getLocators(locator: Locator | string): Promise<Locator[]> {
        const targetLocator = typeof locator === 'string'
            ? this.page.locator(locator)
            : locator;

        const count = await targetLocator.count();
        return Array.from({ length: count }, (_, i) => targetLocator.nth(i));
    }

    /**
     * Wait for selector to be present in DOM
     * Use this instead of waitForTimeout when waiting for elements to load
     */
    async waitForSelector(selector: string, options: { state?: 'attached' | 'detached' | 'visible' | 'hidden'; timeout?: number } = {}) {
        await this.page.waitForSelector(selector, {
            state: options.state || 'attached',
            timeout: options.timeout || this.DEFAULT_TIMEOUT
        });
    }

    /**
     * Wait for a function to return true
     * Use this for complex conditions instead of waitForTimeout
     */
    async waitForCondition(
        condition: () => Promise<boolean>,
        options: { timeout?: number; pollingInterval?: number } = {}
    ): Promise<void> {
        const timeout = options.timeout || this.DEFAULT_TIMEOUT;
        const pollingInterval = options.pollingInterval || 500;
        const startTime = Date.now();

        while (Date.now() - startTime < timeout) {
            if (await condition()) {
                return;
            }
            await this.page.waitForTimeout(pollingInterval);
        }

        // throw new Error(`Condition not met within ${timeout}ms`);
    }

    /**
     * Wait for map or complex component to be ready
     * Combines multiple wait strategies for GIS/map components
     */
    async waitForMapReady(mapSelector: string, options: { timeout?: number } = {}): Promise<void> {
        const timeout = options.timeout || 15000;

        // Wait for map container to be visible
        await this.waitForSelector(mapSelector, { state: 'visible', timeout });

        // Wait for network to be idle (map tiles loading)
        await this.waitForNetworkIdle();

        // Small buffer for map initialization
        await this.page.waitForTimeout(1000);
    }
}