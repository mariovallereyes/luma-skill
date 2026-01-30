/**
 * Luma Web Scraper
 * Scrapes event data from lu.ma pages
 */
import { LumaEvent, Attendee } from './index';
/**
 * Scrape event details from event page
 */
export declare function scrapeEvent(slug: string): Promise<LumaEvent | null>;
/**
 * Scrape events from discover page
 */
export declare function scrapeDiscover(params: {
    lat?: number;
    lng?: number;
    query?: string;
}): Promise<LumaEvent[]>;
/**
 * Scrape user's RSVP'd events (requires auth)
 */
export declare function scrapeMyEvents(cookies: string): Promise<LumaEvent[]>;
/**
 * Scrape hosted events (requires auth)
 */
export declare function scrapeHostedEvents(cookies: string): Promise<LumaEvent[]>;
/**
 * Scrape guest list (requires auth)
 */
export declare function scrapeGuestList(slug: string, cookies: string): Promise<Attendee[]>;
/**
 * Load cookies from pass
 */
export declare function loadCookies(): Promise<string | null>;
/**
 * Check if authenticated
 */
export declare function isAuthenticated(): Promise<boolean>;
//# sourceMappingURL=scraper.d.ts.map