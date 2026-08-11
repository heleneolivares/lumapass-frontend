// Definir enum con valores

export enum EventStatus {
    SCHEDULED = "SCHEDULED",
    COMPLETED = "COMPLETED",
    ONGOING = "ONGOING",
    CANCELLED = "CANCELLED"
}   

// Definir interfaz para el evento
export interface Event {
    id: number;
    name: string;
    description: string;
    date: string;
    /** Monto en pesos chilenos (CLP), sin formato. Usar formatPrice() para mostrarlo. */
    price: number;
    status: EventStatus;
}