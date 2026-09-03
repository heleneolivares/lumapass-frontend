export enum TicketStatus {
    RESERVED = 'RESERVED',
    CONFIRMED = 'CONFIRMED',
    CANCELLED = 'CANCELLED',
    EXPIRED = 'EXPIRED',
}

export interface Ticket {
    id: string;
    eventId: string;
    attendeeName: string;
    quantity: number;
    status: TicketStatus;
}