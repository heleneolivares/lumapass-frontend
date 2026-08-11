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
        <div>
            <h1>LumaPass</h1>
            <p>Bienvenido a LumaPass</p>
        </div>
        <div id="events-container">
            <p class="loading">Cargando eventos...</p>
        </div>
        ${generateReservationForm()}
    `;
    const eventsContainer = document.getElementById('events-container');
    if (!eventsContainer) return;

    setupReservationForm();

    try {
        const eventsList = await getEvents();

        if (eventsList.length === 0) {
            eventsContainer.innerHTML = '<p>No hay eventos disponibles.</p>';
            return;
        }

        eventsContainer.innerHTML = eventsList.map(generateEventCard).join('');
    } catch (error) {
        const message = error instanceof Error ? error.message : 'Error desconocido';
        console.error('Error al cargar eventos:', error);
        eventsContainer.innerHTML = `
        <div class="alerta-error">
            <p> No fue posible obtener eventos. Por favor, intente nuevamente más tarde. </p>
            <small>${message}</small>
        </div>
        `;
    }

    // Delegación: las tarjetas se re-renderizan, así que escuchamos en el contenedor padre
    eventsContainer.addEventListener('click', (domEvent: MouseEvent) => {
        const target = domEvent.target as HTMLElement;
        const button = target.closest('.btn-reservar') as HTMLButtonElement | null;
        if (!button) return;

        const eventId = button.dataset.eventId;
        const eventName = button.dataset.eventName;
        if (!eventId || !eventName) return;

        selectedEventId = Number(eventId);
        selectedEventName = eventName;

        const section = document.getElementById('reserva-section');
        const nameSpan = document.getElementById('reserva-evento-nombre');
        if (section && nameSpan) {
            nameSpan.textContent = selectedEventName;
            section.hidden = false;
            section.scrollIntoView({ behavior: 'smooth' });
        }
    });
}

function setupReservationForm(): void {
    const reservationForm = document.getElementById('reserva-form') as HTMLFormElement | null;
    if (!reservationForm) return;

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

        reservationForm.reset();
        const section = document.getElementById('reserva-section');
        if (section) section.hidden = true;
        selectedEventId = null;
        selectedEventName = null;
    });
}

document.addEventListener('DOMContentLoaded', loadEvents);
