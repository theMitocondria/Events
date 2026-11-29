# Events

Frontend only (no auth, no backend). Vite + React + TypeScript + Tailwind CSS + React Router.

## Run

    npm install
    npm run dev      # http://localhost:5173
    npm run build    # type-check + production build

## Pages

| URL | File |
| --- | --- |
| `/` | `src/pages/Landing.tsx` (add `?error=no-access` to see the red message) |
| `/events` | `src/pages/EventsList.tsx` |
| `/events/:eventId` | `src/pages/EventPage.tsx` (Find Yourself / Everyone tabs) |
| `/events/:eventId/people/:personId` | `src/pages/PersonPage.tsx` |
| `/upload` | `src/pages/Upload.tsx` (requests + your events) |
| `/upload/new` | `src/pages/MakeEvent.tsx` |
| `/upload/:eventId` | `src/pages/EventUpload.tsx` (add files + face detection) |

The full-screen photo view is `src/components/PhotoViewer.tsx`. It opens from any photo grid.

## Dummy behaviour (replace with the backend)

- `src/state/AppState.tsx` holds events, access requests and upload requests in memory. A refresh resets it.
- `CURRENT_USER.isUploader` in `src/data/mock.ts`: `true` opens the Upload page, `false` shows the "Want to upload?" popup.
- Locked events: `access: 'locked'` in `src/data/mock.ts`. Tapping one opens the request popup, then the card shows "Request sent".
- `EventUpload.tsx`: upload and face detection are timers. Every 5th file fails once so the Retry button can be seen.

## Where to tweak

- Colours and font: `src/index.css` (the `@theme` block)
- Dummy events, people and photos: `src/data/mock.ts`
- Cover and viewer image: `public/sample/event-cover.jpg`
- Share/Download behaviour: `PhotoViewer.tsx`. Phone shows Share + Download. Laptop shows Download only.

## Push to GitHub

Create an empty repo on github.com, then:

    git add .
    git commit -m "Initial frontend"
    git remote add origin <your-repo-url>
    git push -u origin main
