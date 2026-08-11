import type { Event } from '../models';
import { formatPrice, formatDate } from '../utils/format';

export function generateEventCard(event: Event): string {
    return `
        <div class="event-card">
            <h2>${event.name}</h2>
            <p>${event.description}</p>
            <p>Fecha: ${formatDate(event.date)}</p>
            <p>Precio: ${formatPrice(event.price)}</p>
            <span class="status ${event.status.toLowerCase()}">${event.status}</span>
            <button type="button" class="btn-reservar" data-event-id="${event.id}" data-event-name="${event.name}">Reservar</button>
        </div>
    `;
}