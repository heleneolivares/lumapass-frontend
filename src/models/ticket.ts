export enum TicketStatus {
    RESERVED = 'RESERVED',
    CONFIRMED = 'CONFIRMED',
    CANCELLED = 'CANCELLED',
    EXPIRED = 'EXPIRED',
}

export interface Ticket {
    id: number;
    eventId: number;
    attendeeName: string;
    quantity: number;
    status: TicketStatus;
}