import { EventStatus, type Event } from '../models';
import { formatPrice, formatDate } from '../utils/format';

// Reservations are only permitted for events that are neither completed nor cancelled.
const NON_RESERVABLE_STATUSES: readonly EventStatus[] = [EventStatus.COMPLETED, EventStatus.CANCELLED];


function generateReservationButton(event: Event): string {
    if (NON_RESERVABLE_STATUSES.includes(event.status)) {
        const reason = event.status === EventStatus.CANCELLED ? 'Cancelado' : 'Finalizado';
        return `<button type="button" class="btn-reservar" disabled>${reason}</button>`;
    }

    return `<button type="button" class="btn-reservar" data-event-id="${event.id}" data-event-name="${event.name}">
        <span>Reservar Pase</span>
        <svg class="btn-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="5" y1="12" x2="19" y2="12"></line>
            <polyline points="12 5 19 12 12 19"></polyline>
        </svg>
    </button>`;
}

export function generateEventCard(event: Event): string {
    return `
        <article class="event-card status-${event.status.toLowerCase()}">
            <div class="card-glass-glow"></div>
            <div class="card-top-bar">
                <span class="status ${event.status.toLowerCase()}">
                    <span class="status-dot"></span>
                    ${event.status}
                </span>
                <span class="card-tag">#${event.id.slice(0, 8).toUpperCase()}</span>
            </div>
            
            <a href="#/evento/${event.id}" class="card-body card-clickable" title="Ver detalles de ${event.name}">
                <h2 class="event-title">${event.name}</h2>
                <p class="event-description">${event.description}</p>
            </a>

            <div class="card-meta">
                <div class="meta-item">
                    <svg class="meta-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                        <line x1="16" y1="2" x2="16" y2="6"></line>
                        <line x1="8" y1="2" x2="8" y2="6"></line>
                        <line x1="3" y1="10" x2="21" y2="10"></line>
                    </svg>
                    <span>${formatDate(event.date)}</span>
                </div>
                <div class="meta-item price-tag">
                    <span class="price-val">${formatPrice(event.price)}</span>
                </div>
            </div>

            <div class="card-actions">
                <a href="#/evento/${event.id}" class="btn-ver-detalle">
                    <span>Ver Detalles & Recinto</span>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <line x1="7" y1="17" x2="17" y2="7"></line>
                        <polyline points="7 7 17 7 17 17"></polyline>
                    </svg>
                </a>
                ${generateReservationButton(event)}
            </div>
        </article>
    `;
}