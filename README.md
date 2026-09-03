# LumaPass

LumaPass is the frontend for a concert ticketing platform. It fetches real event data from the [LumaPass backend](https://github.com/heleneolivares/lumapass-backend) — a Spring Boot microservice backed by PostgreSQL — renders it dynamically to the DOM, and lets users submit real ticket reservations through a validated form. Built without a framework, relying purely on native browser APIs and strict TypeScript typing.

## Features

- **Live event catalog**: events are fetched asynchronously from the real backend API and rendered as cards, with loading and error states handled in the UI.
- **Event detail view and client-side routing**: a hash-based router renders a dedicated detail page per event (`#/evento/{id}`).
- **Real ticket reservation**: clicking "Reservar" on an event opens a native `<dialog>` form to submit an attendee name and quantity. On submit, the reservation is sent to the backend and persisted in PostgreSQL, reducing the event's available capacity in real time.
- **Business rule enforcement**: events that are `COMPLETED` or `CANCELLED` show a disabled button and cannot be reserved. Backend validation errors (invalid quantity, insufficient capacity, event not found) are shown to the user with their real message.
- **Strict typing**: domain entities (`Event`, `Ticket`) are modeled with TypeScript interfaces and enums (`EventStatus`, `TicketStatus`), with no use of `any` anywhere in the codebase.

## Technologies

- **TypeScript** (Vanilla — no frontend framework)
- **Vite** as the build tool and dev server
- **Native ES modules** for code organization (`models/`, `services/`, `components/`, `utils/`)
- **Native `fetch`** for all HTTP communication with the backend
- **Plain CSS** with custom properties, mobile-first responsive layout, and no external fonts or CDNs

## Related Repository

- **Backend (Spring Boot + PostgreSQL + Docker)**: https://github.com/heleneolivares/lumapass-backend

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure the backend URL

Copy `.env.example` to `.env` and adjust the value if your backend runs somewhere other than the default:

```bash
cp .env.example .env
```

### 3. Make sure the backend is running

This app expects the [LumaPass backend](https://github.com/heleneolivares/lumapass-backend) to be running locally (`http://localhost:8080` by default), with its Docker/PostgreSQL database up. See that repository's README for setup instructions.

### 4. Run the development server

```bash
npm run dev
```

The app will be available at `http://localhost:5173`.

### 5. Type-check and build for production

```bash
npm run build
```

## Project Structure

```
src/
├── models/       # TypeScript interfaces and enums (Event, Ticket, EventStatus, TicketStatus)
├── services/     # HTTP clients for the backend API (event.service.ts, ticket.service.ts)
├── components/   # DOM-rendering functions (eventCard.ts, eventDetail.ts, reservationForm.ts)
├── utils/        # Presentation helpers (price and date formatting)
├── style.css     # Design system: tokens, layout, and component styles
└── main.ts       # App entry point: routing, rendering, and reservation form wiring
```