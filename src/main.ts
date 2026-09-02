import { getEvents } from './services/event.service';
import { generateEventCard } from './components/eventCard';
import { generateReservationForm } from './components/reservationForm';
import { TicketStatus, type Ticket } from './models';

const appContainer = document.getElementById('app');

let selectedEventId: number | null = null;
let selectedEventName: string | null = null;

async function loadEvents(): Promise<void> {
    if (!appContainer) return;

    appContainer.innerHTML = `
        <header class="app-header">
            <div class="header-top">
                <div class="brand-badge">
                    <span class="brand-icon">✦</span>
                    <span class="brand-text">LUMAPASS</span>
                </div>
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

        <footer class="app-footer">
            <p>© 2026 LUMAPASS. Todos los derechos reservados. Street & Electronic Experiences.</p>
        </footer>

        ${generateReservationForm()}
    `;
    const eventsContainer = document.getElementById('events-container');
    if (!eventsContainer) return;

    setupReservationForm();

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
        const message = error instanceof Error ? error.message : 'Error desconocido';
        console.error('Error al cargar eventos:', error);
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

    // Delegación: las tarjetas se re-renderizan, así que escuchamos en el contenedor padre
    eventsContainer.addEventListener('click', (domEvent: MouseEvent) => {
        const target = domEvent.target as HTMLElement;
        const button = target.closest('.btn-reservar') as HTMLButtonElement | null;
        if (!button || button.disabled) return;

        const eventId = button.dataset.eventId;
        const eventName = button.dataset.eventName;
        if (!eventId || !eventName) return;

        selectedEventId = Number(eventId);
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

function setupReservationForm(): void {
    const reservationForm = document.getElementById('reserva-form') as HTMLFormElement | null;
    const dialog = document.getElementById('reserva-section') as HTMLDialogElement | null;
    const closeButton = document.getElementById('reserva-cerrar') as HTMLButtonElement | null;
    if (!reservationForm) return;

    if (closeButton && dialog) {
        closeButton.addEventListener('click', () => dialog.close());
    }

    reservationForm.addEventListener('submit', (submitEvent: SubmitEvent) => {
        submitEvent.preventDefault();

        const nameInput = document.getElementById('txt-nombre') as HTMLInputElement | null;
        const quantityInput = document.getElementById('txt-cantidad') as HTMLInputElement | null;
        const errorBlock = document.getElementById('bloque-error') as HTMLElement | null;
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

        const ticket: Ticket = {
            id: Date.now(),
            eventId: selectedEventId,
            attendeeName: nameValue,
            quantity: quantityValue,
            status: TicketStatus.RESERVED,
        };

        console.log('Reserva creada:', ticket);

        const confirmBlock = document.getElementById('reserva-confirmacion');
        if (confirmBlock) {
            confirmBlock.textContent = `¡Reserva confirmada para ${nameValue}! (${quantityValue} entrada(s) para ${selectedEventName}).`;
        }

        reservationForm.reset();

        // Deja ver la confirmación un instante y luego cierra el modal solo
        if (dialog) {
            window.setTimeout(() => dialog.close(), 1800);
        }
    });
}

document.addEventListener('DOMContentLoaded', loadEvents);
