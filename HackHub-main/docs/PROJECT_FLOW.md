# HackHub Project Flow & Architecture

## 1. Project Overview
HackHub is a centralized platform for creating, managing, and discovering hackathons and tech events. It is built with **Next.js 15**, **Firebase (Firestore)**, and **shadcn/ui**.

## 2. Tech Stack
- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS + shadcn/ui
- **Database:** Firebase Firestore
- **Authentication:** Firebase Auth (in progress/planned)
- **AI Integration:** Google Genkit + Gemini (for scraping and recommendations)

## 3. Folder Structure (`src/`)

### `app/` (Routes)
- `page.tsx`: Landing page.
- `admin/`: Admin dashboard.
    - `page.tsx`: Main dashboard (Refactored into sub-components).
    - `create-tsec-post/`: Page to create/import TSEC events.
- `hackers/`: Hacker-facing pages (feed, profile).
- `tsec/`: TSEC-specific pages.
- `api/`: API Routes (e.g., `/api/scrape` for Genkit scraper).

### `components/`
- `ui/`: Reusable primitives from shadcn/ui (Button, Card, Input, etc.).
- `admin/`: Admin-specific components (`AdminOverview`, `PendingApprovals`).
- `hackers/`: Components for user feed, posts, etc.
- `shared/`: Shared layout components (Navbar, Footer).

### `lib/`
- `types.ts`: **Central source of truth for TypeScript interfaces**.
- `utils.ts`: Helper functions (Tailwind class merger).
- `scraper.ts`: Cheerio/AI logic for scraping hackathons.

### `firebase/`
- `config.ts`: Firebase initialization.
- `server.ts`: Firebase Admin SDK for server-side operations.

### `hooks/`
- `use-toast.ts`: Toast notification hook.

## 4. Key Data Flow

### Event Creation Flow (TSEC)
1.  **Admin** visits `/admin/create-tsec-post`.
2.  Fills form or pastes JSON.
3.  **Client:** Calls `bulkImportTSECEvents` (Server Action).
4.  **Server:** Validates data -> Writes to `tsec_events` collection in Firestore.
5.  **Client:** Receives success/error -> Shows Toast.

### Scraping Flow
1.  **Admin** enters URL in dashboard.
2.  **Client:** POST `/api/scrape?url=...`.
3.  **API:** `src/app/api/scrape/route.ts` calls `scrapeHackathonData`.
4.  **Genkit:** AI parses HTML -> Returns structured JSON.
5.  **Client:** Updates local state with new data (Pending Approval).
6.  **Admin** clicks "Approve".
7.  **Server Action:** `approveCompetition` saves to Firestore.

## 5. Recent Improvements
- **Refactoring:** `AdminDashboard` split into modular components for better maintainability.
- **Type Safety:** Removed `any` types; introduced proper `Timestamp | Date` handling for Firestore compatibility.
- **Cleanup:** Fixed syntax errors and removed duplicate logic in TSEC creation forms.

## 6. How to Contribute
- **Always use `src/lib/types.ts`** for interfaces.
- **Server Actions** should handle data mutations.
- **Components** should be small and focused.
