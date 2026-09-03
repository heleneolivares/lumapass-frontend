import { type Event } from '../models';

const EVENTS_BASE_URL = `${import.meta.env.VITE_API_BASE_URL}/events`;

/**
 * Fetches the complete list of events from the LumaPass backend.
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
 * Returns null when the event does not exist (HTTP 404).
 */
export async function getEventById(id: string): Promise<Event | null> {
    const response = await fetch(`${EVENTS_BASE_URL}/${id}`);
    if (response.status === 404) {
        return null;
    }
    if (!response.ok) {
        throw new Error(`Error fetching event ${id}: ${response.status}`);
    }
    return (await response.json()) as Event;
}