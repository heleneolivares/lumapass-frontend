import { EventStatus, type Event } from '../models';
import { formatPrice, formatDate } from '../utils/format';

const NON_RESERVABLE_STATUSES: readonly EventStatus[] = [EventStatus.COMPLETED, EventStatus.CANCELLED];

function generateReservationButton(event: Event): string {
    if (NON_RESERVABLE_STATUSES.includes(event.status)) {
        const reason = event.status === EventStatus.CANCELLED ? 'Evento Cancelado' : 'Evento Finalizado';
        return `<button type="button" class="btn-reservar btn-detail-action" disabled>${reason}</button>`;
    }

    return `<button type="button" class="btn-reservar btn-detail-action" data-event-id="${event.id}" data-event-name="${event.name}">
        <span>Reservar Entrada Ahora</span>
        <svg class="btn-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="5" y1="12" x2="19" y2="12"></line>
            <polyline points="12 5 19 12 12 19"></polyline>
        </svg>
    </button>`;
}

export function generateEventDetail(event: Event): string {
    const highlights = event.highlights ?? [
        'Acceso general a todos los escenarios',
        'Puntos de hidratación gratuitos',
        'Experiencia de sonido e iluminación de alta fidelidad',
        'Ingreso rápido con código QR digital'
    ];

    return `
        <div class="event-detail-view">
            <nav class="detail-nav">
                <a href="#/" class="btn-back">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <line x1="19" y1="12" x2="5" y2="12"></line>
                        <polyline points="12 19 5 12 12 5"></polyline>
                    </svg>
                    <span>Volver a la cartelera</span>
                </a>
                <span class="detail-pass-tag">PASS ID: #LP-${event.id.slice(0, 8).toUpperCase()}</span>
            </nav>

            <header class="detail-hero">
                <div class="detail-hero-glow"></div>
                <div class="detail-header-top">
                    <span class="status ${event.status.toLowerCase()}">
                        <span class="status-dot"></span>
                        ${event.status}
                    </span>
                    ${event.category ? `<span class="category-pill">${event.category}</span>` : ''}
                </div>
                
                <h1 class="detail-title">${event.name}</h1>
                <p class="detail-description">${event.description}</p>
            </header>

            <div class="detail-content-grid">
                <!-- Left Column: Information and Experience -->
                <div class="detail-main-col">
                    <section class="detail-glass-section">
                        <h2 class="section-title">
                            <span class="section-icon">📍</span>
                            <span>Detalles de la Experiencia</span>
                        </h2>

                        <div class="specs-grid">
                            <div class="spec-card">
                                <div class="spec-label">Fecha del Evento</div>
                                <div class="spec-value">${formatDate(event.date)}</div>
                            </div>
                            <div class="spec-card">
                                <div class="spec-label">Recinto / Venue</div>
                                <div class="spec-value">${event.venue ?? 'Venue por confirmar'}</div>
                            </div>
                            <div class="spec-card">
                                <div class="spec-label">Ubicación</div>
                                <div class="spec-value">${event.locationCity ?? 'Santiago, Chile'}</div>
                            </div>
                            <div class="spec-card">
                                <div class="spec-label">Aforo Disponible</div>
                                <div class="spec-value">${event.availableCapacity !== undefined ? `${event.availableCapacity} cupos` : 'Capacidad Limitada'}</div>
                            </div>
                        </div>
                    </section>

                    <section class="detail-glass-section">
                        <h2 class="section-title">
                            <span class="section-icon">✦</span>
                            <span>Qué incluye tu pase</span>
                        </h2>
                        <ul class="highlights-list">
                            ${highlights
            .map(
                (highlight) => `
                                <li class="highlight-item">
                                    <div class="highlight-check">
                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                                            <polyline points="20 6 9 17 4 12"></polyline>
                                        </svg>
                                    </div>
                                    <span>${highlight}</span>
                                </li>
                            `
            )
            .join('')}
                        </ul>
                    </section>
                </div>

                <!-- Right Column: Booking and Reservation Card -->
                <aside class="detail-sidebar-col">
                    <div class="booking-glass-card">
                        <div class="booking-glow"></div>
                        <div class="booking-badge">ACCESO OFICIAL</div>
                        
                        <div class="booking-price-container">
                            <span class="price-prefix">Precio por entrada</span>
                            <div class="price-display">${formatPrice(event.price)}</div>
                            <span class="price-tax">Impuestos e ingreso oficial incluidos</span>
                        </div>

                        <div class="booking-actions">
                            ${generateReservationButton(event)}
                        </div>

                        <div class="booking-guarantees">
                            <div class="guarantee-item">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                                </svg>
                                <span>Garantía y validación QR oficial</span>
                            </div>
                            <div class="guarantee-item">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                    <circle cx="12" cy="12" r="10"></circle>
                                    <polyline points="12 6 12 12 14 14"></polyline>
                                </svg>
                                <span>Confirmación y reserva en tiempo real</span>
                            </div>
                        </div>
                    </div>
                </aside>
            </div>
        </div>
    `;
}