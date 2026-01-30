/**
 * Luma API Client
 * Handles all communication with the Luma API
 */
import { LumaEvent, Attendee, Location } from './index';
export declare class LumaAPI {
    private apiKey;
    constructor(apiKey: string);
    private request;
    /**
     * List events with optional filters
     */
    listEvents(params: {
        hostId?: string;
        startDate?: string;
        endDate?: string;
        location?: Location;
        radiusMiles?: number;
        limit?: number;
    }): Promise<LumaEvent[]>;
    /**
     * Get a single event by ID
     */
    getEvent(eventId: string): Promise<LumaEvent>;
    /**
     * Create a new event
     */
    createEvent(event: Partial<LumaEvent>): Promise<LumaEvent>;
    /**
     * Update an existing event
     */
    updateEvent(eventId: string, updates: Partial<LumaEvent>): Promise<LumaEvent>;
    /**
     * Get guest list for an event
     */
    getGuests(eventId: string): Promise<Attendee[]>;
    /**
     * RSVP to an event
     */
    rsvp(eventId: string, response: 'yes' | 'no'): Promise<void>;
    /**
     * Cancel RSVP
     */
    cancelRSVP(eventId: string): Promise<void>;
    /**
     * Get check-in status
     */
    getCheckinStatus(eventId: string): Promise<{
        total: number;
        checked_in: number;
        pending: number;
    }>;
    /**
     * Check in an attendee
     */
    checkinAttendee(eventId: string, attendeeId: string): Promise<void>;
}
/**
 * Create Luma API client from pass
 */
export declare function createLumaClient(): Promise<LumaAPI | null>;
//# sourceMappingURL=api.d.ts.map