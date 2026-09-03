import { getEvents, getEventById } from './services/event.service';
import { reserveTicket } from './services/ticket.service';
import { generateEventCard } from './components/eventCard';
import { generateEventDetail } from './components/eventDetail';
import { generateReservationForm } from './components/reservationForm';

const appContainer = document.getElementById('app');

let selectedEventId: string | null = null;
let selectedEventName: string | null = null;

/**
 * Initializes the base layout structure and mounts permanent app shell elements.
 */
function initAppShell(): void {
    if (!appContainer) return;
    appContainer.innerHTML = `
        <div id="view-container"></div>
        <footer class="app-footer">
            <p>© 2026 LUMAPASS. All rights reserved. Official Passes & Urban Experiences.</p>
        </footer>
        ${generateReservationForm()}
    `;
    setupReservationForm();
    setupGlobalReservationDelegation();
}

/**
 * Renders the main catalog view with all available events.
 */
async function renderCatalogPage(): Promise<void> {
    const viewContainer = document.getElementById('view-container');
    if (!viewContainer) return;

    window.scrollTo({ top: 0, behavior: 'smooth' });

    viewContainer.innerHTML = `
        <header class="app-header">
            <div class="header-top">
                <a href="#/" class="brand-badge brand-link" title="LumaPass Home">
                    <span class="brand-icon">✦</span>
                    <span class="brand-text">LUMAPASS</span>
                </a>
                <div class="header-live-pill">
                    <span class="live-pulse"></span>
                    <span>SEASON 2026 // LIVE</span>
                </div>
            </div>
            
            <div class="hero-content">
                <h1 class="hero-title">Pases & Festivales <span class="gradient-text">Urbanos</span></h1>
                <p class="hero-subtitle">Descubre, reserva y vive las mejores experiencias musicales con accesos oficiales y confirmación inmediata.</p>
            </div>
        </header>

        <main class="content-wrapper">
            <div class="section-headline">
                <div class="headline-tag">
                    <span class="tag-line"></span>
                    <span>CARTELERA DE EVENTOS</span>
                </div>
            </div>

            <div id="events-container">
                <div class="loading-box">
                    <div class="glass-spinner"></div>
                    <p class="loading">Cargando eventos oficiales...</p>
                </div>
            </div>
        </main>
    `;

    const eventsContainer = document.getElementById('events-container');
    if (!eventsContainer) return;

    try {
        const eventsList = await getEvents();

        if (eventsList.length === 0) {
            eventsContainer.innerHTML = `
                <div class="empty-state">
                    <span class="empty-icon">🎟️</span>
                    <h3>No hay eventos disponibles</h3>
                    <p>Vuelve a consultar pronto para los nuevos lanzamientos de la temporada.</p>
                </div>
            `;
            return;
        }

        eventsContainer.innerHTML = eventsList.map(generateEventCard).join('');
    } catch (error) {
        const message = error instanceof Error ? error.message : 'Unknown error';
        console.error('Error loading events:', error);
        eventsContainer.innerHTML = `
            <div class="alerta-error">
                <div class="error-header">
                    <span class="error-icon">⚠️</span>
                    <p>No fue posible obtener eventos</p>
                </div>
                <small>${message}. Por favor, intente nuevamente más tarde.</small>
            </div>
        `;
    }
}

/**
 * Renders the detailed view for an individual event.
 */
async function renderEventDetailPage(eventId: string): Promise<void> {
    const viewContainer = document.getElementById('view-container');
    if (!viewContainer) return;

    window.scrollTo({ top: 0, behavior: 'smooth' });

    viewContainer.innerHTML = `
        <div class="loading-box">
            <div class="glass-spinner"></div>
            <p class="loading">Cargando información del evento...</p>
        </div>
    `;

    try {
        const event = await getEventById(eventId);

        if (!event) {
            viewContainer.innerHTML = `
                <div class="empty-state">
                    <span class="empty-icon">🔍</span>
                    <h3>Evento no encontrado</h3>
                    <p>El evento que estás buscando no existe o fue removido de la cartelera.</p>
                    <a href="#/" class="btn-back" style="margin-top: 1.5rem;">
                        <span>← Volver a la cartelera</span>
                    </a>
                </div>
            `;
            return;
        }

        viewContainer.innerHTML = generateEventDetail(event);
    } catch (error) {
        const message = error instanceof Error ? error.message : 'Unknown error';
        console.error('Error loading event detail:', error);
        viewContainer.innerHTML = `
            <div class="alerta-error">
                <div class="error-header">
                    <span class="error-icon">⚠️</span>
                    <p>Error al cargar el evento</p>
                </div>
                <small>${message}. Por favor, regresa a la cartelera principal.</small>
                <a href="#/" class="btn-back" style="margin-top: 1rem; align-self: flex-start;">
                    <span>← Volver a la cartelera</span>
                </a>
            </div>
        `;
    }
}

/**
 * Hash-based client-side router for SPA navigation.
 */
function handleRoute(): void {
    const hash = window.location.hash.trim();
    const eventMatch = hash.match(/^#\/evento\/([^/]+)$/) || hash.match(/^#\/event\/([^/]+)$/);

    if (eventMatch) {
        const eventId = eventMatch[1];
        renderEventDetailPage(eventId);
    } else {
        renderCatalogPage();
    }
}

/**
 * Configures global event delegation for ticket reservation buttons across all views.
 */
function setupGlobalReservationDelegation(): void {
    if (!appContainer) return;

    appContainer.addEventListener('click', (domEvent: MouseEvent) => {
        const target = domEvent.target as HTMLElement;
        const button = target.closest('.btn-reservar') as HTMLButtonElement | null;
        if (!button || button.disabled) return;

        // Prevent click from triggering unintended parent anchor navigation
        domEvent.preventDefault();
        domEvent.stopPropagation();

        const eventId = button.dataset.eventId;
        const eventName = button.dataset.eventName;
        if (!eventId || !eventName) return;

        selectedEventId = eventId;
        selectedEventName = eventName;

        const section = document.getElementById('reserva-section') as HTMLDialogElement | null;
        const nameSpan = document.getElementById('reserva-evento-nombre');
        const errorBlock = document.getElementById('bloque-error');
        const confirmBlock = document.getElementById('reserva-confirmacion');
        if (section && nameSpan) {
            nameSpan.textContent = selectedEventName;
            if (errorBlock) errorBlock.textContent = '';
            if (confirmBlock) confirmBlock.textContent = '';
            section.showModal();
        }
    });
}

/**
 * Sets up listeners and validation logic for the reservation modal form.
 */
function setupReservationForm(): void {
    const reservationForm = document.getElementById('reserva-form') as HTMLFormElement | null;
    const dialog = document.getElementById('reserva-section') as HTMLDialogElement | null;
    const closeButton = document.getElementById('reserva-cerrar') as HTMLButtonElement | null;
    if (!reservationForm) return;

    if (closeButton && dialog) {
        closeButton.addEventListener('click', () => dialog.close());
    }

    // Allow closing modal when clicking directly on the backdrop area
    if (dialog) {
        dialog.addEventListener('click', (event: MouseEvent) => {
            if (event.target === dialog) {
                dialog.close();
            }
        });
    }

    reservationForm.addEventListener('submit', async (submitEvent: SubmitEvent) => {
        submitEvent.preventDefault();

        const nameInput = document.getElementById('txt-nombre') as HTMLInputElement | null;
        const quantityInput = document.getElementById('txt-cantidad') as HTMLInputElement | null;
        const errorBlock = document.getElementById('bloque-error') as HTMLElement | null;
        const confirmBlock = document.getElementById('reserva-confirmacion');
        const submitButton = reservationForm.querySelector('.btn-confirmar') as HTMLButtonElement | null;
        if (!nameInput || !quantityInput) return;

        const nameValue = nameInput.value.trim();
        const quantityValue = parseInt(quantityInput.value, 10);

        if (selectedEventId === null) {
            if (errorBlock) errorBlock.textContent = 'No se ha seleccionado un evento.';
            return;
        }

        if (nameValue.length === 0 || isNaN(quantityValue) || quantityValue <= 0) {
            if (errorBlock) errorBlock.textContent = 'Ingresa un nombre y una cantidad válida.';
            return;
        }

        if (errorBlock) errorBlock.textContent = '';
        if (confirmBlock) confirmBlock.textContent = '';
        if (submitButton) submitButton.disabled = true;

        try {
            await reserveTicket(selectedEventId, nameValue, quantityValue);

            if (confirmBlock) {
                confirmBlock.textContent = `¡Reserva confirmada para ${nameValue}! (${quantityValue} entrada(s) para ${selectedEventName}).`;
            }

            reservationForm.reset();

            // Refresh the current view so the updated available capacity is reflected
            handleRoute();

            if (dialog) {
                window.setTimeout(() => dialog.close(), 1800);
            }
        } catch (error) {
            const message = error instanceof Error ? error.message : 'No fue posible completar la reserva.';
            if (errorBlock) errorBlock.textContent = message;
        } finally {
            if (submitButton) submitButton.disabled = false;
        }
    });
}

function init(): void {
    initAppShell();
    handleRoute();
    window.addEventListener('hashchange', handleRoute);
}

document.addEventListener('DOMContentLoaded', init);