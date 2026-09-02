// Value formatting helpers for UI presentation (separate from domain model)

/**
 * Formats a numeric amount as Chilean currency (CLP).
 * e.g., formatPrice(39990) -> "$39.990"
 */
export function formatPrice(amount: number, currency = 'CLP'): string {
    return new Intl.NumberFormat('es-CL', {
        style: 'currency',
        currency,
        maximumFractionDigits: 0,
    }).format(amount);
}

/**
 * Formats an ISO date string into human-readable Chilean date format.
 * e.g., formatDate("2026-01-01") -> "01 de enero de 2026"
 */
export function formatDate(isoDate: string): string {
    return new Date(isoDate).toLocaleDateString('es-CL', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
    });
}