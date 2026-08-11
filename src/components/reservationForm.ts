export function generateReservationForm(): string {
    return `
        <dialog id="reserva-section">
            <button type="button" id="reserva-cerrar" aria-label="Cerrar formulario de reserva">✕</button>
            <h2>Reservar: <span id="reserva-evento-nombre"></span></h2>
            <form id="reserva-form">
                <input type="text" id="txt-nombre" placeholder="Tu nombre" />
                <input type="number" id="txt-cantidad" placeholder="Cantidad" min="1" />
                <p id="bloque-error"></p>
                <button type="submit">Confirmar reserva</button>
            </form>
            <p id="reserva-confirmacion"></p>
        </dialog>
    `;
}
