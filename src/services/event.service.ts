import { type Event } from '../models';

/**
 * Obtiene la lista de eventos.
 * Hoy devuelve datos de ejemplo; cuando exista la API real, este es el único
 * lugar que cambia (fetch + mapeo de DTO a Event) — quienes lo consumen no se tocan.
 */
export async function getEvents(): Promise<Event[]> {
    const response = await fetch('/events.json');
    if (!response.ok) {
        throw new Error(`Error al obtener eventos: ${response.status}`);
    }
    return (await response.json()) as Event[];
}
