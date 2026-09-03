import { type Event } from '../models';

const EVENTS_BASE_URL = 'http://localhost:8080/api/v1/events';

/**
 * Fetches the complete list of events.
 * Currently returns mock data; when a real API is connected, this is the only
 * place that changes (fetch + DTO-to-Event mapping) — consumer components remain untouched.
 */
export async function getEvents(): Promise<Event[]> {
    const response = await fetch(EVENTS_BASE_URL);
    if (!response.ok) {
        throw new Error(`Error fetching events: ${response.status}`);
    }
    return (await response.json()) as Event[];
}

/**
 * Fetches an individual event by its unique identifier.
 */
export async function getEventById(id: string): Promise<Event | null> {
    const response = await fetch(`${EVENTS_BASE_URL}/${id}`);
    if (response.status === 404) {
        return null;
    }
    if (!response.ok) {
        throw new Error(`Error fetching event${id}: ${response.status}`);
    }
    return (await response.json()) as Event;
}


