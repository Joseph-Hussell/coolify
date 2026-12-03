import type { Locator, Page } from '@playwright/test';

export async function openDashboard(page: Page): Promise<void> {
    await page.goto('/');
}

/** The link to a server in the Servers section of the dashboard. */
export function dashboardServer(page: Page, serverName: string): Locator {
    return page.getByRole('main').getByRole('link', { name: new RegExp(`^${serverName}\\b`) });
}

export function dashboardHeading(page: Page, title: 'Projects' | 'Servers'): Locator {
    return page.getByRole('heading', { name: title, exact: true });
}
