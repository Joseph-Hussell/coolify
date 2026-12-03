import type { Page } from '@playwright/test';

/**
 * Closes the reminders that slide in at the bottom of every page (real-time connection, sponsorship,
 * notifications) when one covers an element that a test wants to use. They can show at any time.
 */
export async function dismissPopups(page: Page): Promise<void> {
    await page.addLocatorHandler(
        page.getByRole('button', { name: /^Dismiss .*(reminder|warning)$/ }).first(),
        // An open modal makes the page behind it inert, and reminders can overlap, so a pointer click can
        // never land. Send the click event to the button; its own handler closes the reminder.
        // A second reminder can show after the first one closes, so do not wait for the locator to hide.
        (button) => button.dispatchEvent('click'),
        { noWaitAfter: true },
    );
}
