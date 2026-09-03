// Define enum with status values
export enum EventStatus {
    SCHEDULED = "SCHEDULED",
    COMPLETED = "COMPLETED",
    ONGOING = "ONGOING",
    CANCELLED = "CANCELLED"
}

// Define interface for an event
export interface Event {
    id: string;
    name: string;
    description: string;
    date: string;
    /** Amount in Chilean Pesos (CLP), unformatted. Use formatPrice() to display it. */
    price: number;
    status: EventStatus;
    venue?: string;
    category?: string;
    highlights?: string[];
    locationCity?: string;
    availableCapacity?: number;
}