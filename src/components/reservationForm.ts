export function generateReservationForm(): string {
    return `
        <section id="reserva-section" hidden>
            <h2>Reservar: <span id="reserva-evento-nombre"></span></h2>
            <form id="reserva-form">
                <input type="text" id="txt-nombre" placeholder="Tu nombre" />
                <input type="number" id="txt-cantidad" placeholder="Cantidad" min="1" />
                <p id="bloque-error"></p>
                <button type="submit">Confirmar reserva</button>
            </form>
        </section>
    `;
}
