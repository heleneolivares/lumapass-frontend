import { type Ticket } from '../models';

const EVENTS_BASE_URL = 'http://localhost:8080/api/v1/events';

/**
 * Reserves tickets for a given event by sending the reservation to the backend.
 * Throws an Error with the backend's message when the reservation cannot be completed
 * (e.g. invalid quantity, event not found, or not enough capacity).
 */
export async function reserveTicket(eventId: string, attendeeName: string, quantity: number): Promise<Ticket> {
    const response = await fetch(`${EVENTS_BASE_URL}/${eventId}/reservations`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ attendeeName, quantity }),
    });

    if (!response.ok) {
        const errorBody = await response.json().catch(() => null);
        throw new Error(errorBody?.message ?? `Error creating reservation: ${response.status}`);
    }

    return (await response.json()) as Ticket;
}