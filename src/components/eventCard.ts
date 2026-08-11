import { EventStatus, type Event } from '../models';
import { formatPrice, formatDate } from '../utils/format';

// Solo tiene sentido reservar entradas para eventos que aún no terminaron ni se cancelaron.
const NON_RESERVABLE_STATUSES: readonly EventStatus[] = [EventStatus.COMPLETED, EventStatus.CANCELLED];

function generateReservationButton(event: Event): string {
    if (NON_RESERVABLE_STATUSES.includes(event.status)) {
        const reason = event.status === EventStatus.CANCELLED ? 'Evento cancelado' : 'Evento finalizado';
        return `<button type="button" class="btn-reservar" disabled>${reason}</button>`;
    }

    return `<button type="button" class="btn-reservar" data-event-id="${event.id}" data-event-name="${event.name}">Reservar</button>`;
}

export function generateEventCard(event: Event): string {
    return `
        <div class="event-card">
            <h2>${event.name}</h2>
            <p>${event.description}</p>
            <p>Fecha: ${formatDate(event.date)}</p>
            <p>Precio: ${formatPrice(event.price)}</p>
            <span class="status ${event.status.toLowerCase()}">${event.status}</span>
            ${generateReservationButton(event)}
        </div>
    `;
}