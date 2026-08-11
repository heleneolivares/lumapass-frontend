// Formateo de valores para presentación (no forma parte del modelo de dominio)

/**
 * Formatea un monto numérico como moneda chilena (CLP).
 * Ej: formatPrice(39990) -> "$39.990"
 */
export function formatPrice(amount: number, currency = 'CLP'): string {
    return new Intl.NumberFormat('es-CL', {
        style: 'currency',
        currency,
        maximumFractionDigits: 0,
    }).format(amount);
}

export function formatDate(isoDate: string): string {
    return new Date(isoDate).toLocaleDateString('es-CL', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
    });
}