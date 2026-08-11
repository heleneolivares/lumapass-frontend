# LumaPass

LumaPass is a self-contained frontend project for browsing events and reserving tickets. It fetches event data asynchronously, renders it dynamically to the DOM, and lets users submit a reservation through a validated form — all without a framework, relying purely on native browser APIs and strict TypeScript typing.

## Features

- **Dynamic event catalog**: events are fetched asynchronously and rendered as cards, with loading and error states handled in the UI.
- **Ticket reservation modal**: clicking "Reservar" on an event card opens a native `<dialog>` form to submit an attendee name and quantity, with client-side validation, null-safe DOM access, and an on-screen success confirmation.
- **Business rule enforcement**: events that are `COMPLETED` or `CANCELLED` show a disabled button and cannot be reserved.
- **Strict typing**: domain entities (`Event`, `Ticket`) are modeled with TypeScript interfaces and enums (`EventStatus`, `TicketStatus`), with no use of `any` anywhere in the codebase.

## Technologies

- **TypeScript** (Vanilla — no frontend framework)
- **Vite** as the build tool and dev server
- **Native ES modules** for code organization (`models/`, `services/`, `components/`, `utils/`)
- **Plain CSS** with custom properties, mobile-first responsive layout, and no external fonts or CDNs

## Getting Started

### Install dependencies

```bash
npm install
```

### Run the development server

```bash
npm run dev
```

### Type-check and build for production

```bash
npm run build
```

## Project Structure

```
src/
├── models/       # TypeScript interfaces and enums (Event, Ticket, EventStatus, TicketStatus)
├── services/     # Data-fetching logic (event.service.ts)
├── components/   # DOM-rendering functions (eventCard.ts, reservationForm.ts)
├── utils/        # Presentation helpers (price and date formatting)
├── style.css     # Design system: tokens, layout, and component styles
└── main.ts       # App entry point: renders events and wires up the reservation form
public/
└── events.json   # Static event data, served and consumed via fetch()
```
