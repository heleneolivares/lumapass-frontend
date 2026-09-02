import { type Event } from '../models';

/**
 * Fetches the complete list of events.
 * Currently returns mock data; when a real API is connected, this is the only
 * place that changes (fetch + DTO-to-Event mapping) — consumer components remain untouched.
 */
export async function getEvents(): Promise<Event[]> {
    const response = await fetch('/events.json');
    if (!response.ok) {
        throw new Error(`Error fetching events: ${response.status}`);
    }
    return (await response.json()) as Event[];
}

/**
 * Fetches an individual event by its unique identifier.
 */
export async function getEventById(id: number): Promise<Event | null> {
    const events = await getEvents();
    return events.find((event) => event.id === id) ?? null;
}


