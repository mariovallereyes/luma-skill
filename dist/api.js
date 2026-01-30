"use strict";
/**
 * Luma API Client
 * Handles all communication with the Luma API
 */
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.LumaAPI = void 0;
exports.createLumaClient = createLumaClient;
const LUMA_API_BASE = 'https://api.lu.ma/v1';
class LumaAPI {
    constructor(apiKey) {
        this.apiKey = apiKey;
    }
    async request(endpoint, options = {}) {
        const url = `${LUMA_API_BASE}${endpoint}`;
        const response = await fetch(url, {
            ...options,
            headers: {
                'Authorization': `Bearer ${this.apiKey}`,
                'Content-Type': 'application/json',
                ...options.headers,
            },
        });
        if (!response.ok) {
            throw new Error(`Luma API error: ${response.status} ${response.statusText}`);
        }
        return response.json();
    }
    /**
     * List events with optional filters
     */
    async listEvents(params) {
        const queryParams = new URLSearchParams();
        if (params.hostId)
            queryParams.set('host_id', params.hostId);
        if (params.startDate)
            queryParams.set('start_date', params.startDate);
        if (params.endDate)
            queryParams.set('end_date', params.endDate);
        if (params.limit)
            queryParams.set('limit', params.limit.toString());
        const query = queryParams.toString();
        const endpoint = `/events${query ? `?${query}` : ''}`;
        const data = await this.request(endpoint);
        return data.events;
    }
    /**
     * Get a single event by ID
     */
    async getEvent(eventId) {
        return this.request(`/events/${eventId}`);
    }
    /**
     * Create a new event
     */
    async createEvent(event) {
        return this.request('/events', {
            method: 'POST',
            body: JSON.stringify(event),
        });
    }
    /**
     * Update an existing event
     */
    async updateEvent(eventId, updates) {
        return this.request(`/events/${eventId}`, {
            method: 'PATCH',
            body: JSON.stringify(updates),
        });
    }
    /**
     * Get guest list for an event
     */
    async getGuests(eventId) {
        const data = await this.request(`/events/${eventId}/guests`);
        return data.guests;
    }
    /**
     * RSVP to an event
     */
    async rsvp(eventId, response) {
        await this.request(`/events/${eventId}/rsvp`, {
            method: 'POST',
            body: JSON.stringify({ response }),
        });
    }
    /**
     * Cancel RSVP
     */
    async cancelRSVP(eventId) {
        await this.request(`/events/${eventId}/rsvp`, {
            method: 'DELETE',
        });
    }
    /**
     * Get check-in status
     */
    async getCheckinStatus(eventId) {
        return this.request(`/events/${eventId}/checkin`);
    }
    /**
     * Check in an attendee
     */
    async checkinAttendee(eventId, attendeeId) {
        await this.request(`/events/${eventId}/checkin`, {
            method: 'POST',
            body: JSON.stringify({ attendee_id: attendeeId }),
        });
    }
}
exports.LumaAPI = LumaAPI;
/**
 * Create Luma API client from pass
 */
async function createLumaClient() {
    try {
        const { exec } = await Promise.resolve().then(() => __importStar(require('child_process')));
        const { promisify } = await Promise.resolve().then(() => __importStar(require('util')));
        const execAsync = promisify(exec);
        const { stdout } = await execAsync('pass show luma/api_key 2>/dev/null', {
            encoding: 'utf8',
        });
        const apiKey = stdout.trim();
        if (!apiKey) {
            return null;
        }
        return new LumaAPI(apiKey);
    }
    catch (error) {
        console.error('Failed to load Luma API key:', error);
        return null;
    }
}
//# sourceMappingURL=api.js.map