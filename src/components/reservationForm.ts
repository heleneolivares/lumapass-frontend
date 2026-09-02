export function generateReservationForm(): string {
    return `
        <dialog id="reserva-section" class="glass-modal">
            <div class="modal-card">
                <div class="modal-glow"></div>
                <button type="button" id="reserva-cerrar" aria-label="Cerrar formulario de reserva">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                </button>
                <div class="modal-header">
                    <span class="modal-pill">LUMAPASS ACCESS</span>
                    <h2 class="modal-title">Reservar: <span id="reserva-evento-nombre"></span></h2>
                    <p class="modal-subtitle">Ingresa tus datos para asegurar tus accesos oficiales.</p>
                </div>
                <form id="reserva-form">
                    <div class="form-group">
                        <label for="txt-nombre" class="form-label">Nombre del asistente</label>
                        <div class="input-wrapper">
                            <input type="text" id="txt-nombre" placeholder="Ej. Alex Mercer" autocomplete="name" />
                        </div>
                    </div>

                    <div class="form-group">
                        <label for="txt-cantidad" class="form-label">Cantidad de entradas</label>
                        <div class="input-wrapper">
                            <input type="number" id="txt-cantidad" placeholder="1" min="1" value="1" />
                        </div>
                    </div>

                    <div id="bloque-error" class="form-error"></div>

                    <button type="submit" class="btn-confirmar">
                        <span>Confirmar Reserva</span>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                    </button>
                </form>
                <div id="reserva-confirmacion" class="form-confirmation"></div>
            </div>
        </dialog>
    `;
}

