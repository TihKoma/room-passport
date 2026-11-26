# Room Passport — conference room catalog

A catalogue of the company's conference rooms: location, equipment, furniture dimensions, photos and the "wallpapers" — branded images with a Wi-Fi QR code that are shown on the screens inside each room. IT and facility teams use it to keep room data accurate and to roll out screen branding, while employees browse and filter rooms to pick the right one for a meeting.

## Stack

| Area | Tech |
| --- | --- |
| UI | React 18, TypeScript 5, Gravity UI (`@gravity-ui/uikit`, `navigation`, `icons`), SCSS modules |
| Build | Vite 5, `vite-plugin-svgr`, `vite-tsconfig-paths`, `vite-plugin-checker`, CSP generation |
| Routing | React Router 7 (`createBrowserRouter`, lazy pages) |
| State | Zustand 5 + Immer |
| Data | Axios (`shared/api`), `query-string` for filters |
| Forms | `react-hook-form` with hand-written resolvers |
| Interactions | `@dnd-kit` (wallpaper ordering, table selection), Gravity modals via `@yandex-infradev/show-modal` |
| Misc | i18next / react-i18next (ru + en), `date-fns`, `dayjs`, `react-error-boundary` |
| Tests | Playwright (e2e + HAR mocks + screenshot diffs) |
| Quality | ESLint 9, Stylelint, Prettier, `tsc --noEmit` |
| Delivery | Docker (multi-stage) + nginx, Yandex Deploy unit (`a.yaml`) |

## Architecture

Feature-Sliced Design layout: pages compose widgets, widgets compose features, features work with entities.

```
src/
├── app/        # shell: router, layout, i18n, theme, global styles
├── pages/      # RoomsList, Room, Wallpapers, Gallery, NotFound
├── widgets/    # AsideHeader, Header, Footer, access guards, wallpaper drawers
├── features/   # AddRoom, EditRooms, Filters, Gallery, UploadImage, WallpaperForm,
│               # WallpaperDetails, WallpapersList, ImageSelect, ImagePreview,
│               # LocationsTree*, TableSelectActions, DeleteImageButton, Widget
├── entities/   # Room, RoomImage, Office, Floor, City, Country, Equipments,
│               # Wallpaper, WallpaperLocationTree, User
└── shared/     # api client, ui kit, lib helpers, icons, images, constants
tests/          # Playwright: page objects, HAR mocks, reference screenshots
```

## Key features

- **Rooms table** with a combined text search and a rich filter panel: location (country → city → office → floor), room type, equipment (hatches, tablet/codec/TV mounting, VCS controls, vendor), numeric ranges (table width/length/diameter, TV-to-floor and TV-to-table distance, area, seats) and boolean "tumblers" such as VIP, raised floor, marker board or meeting synchronisation.
- **CSV export** of the filtered room list.
- **Room card** with full specs, photo gallery and the editable public description; an experimental room-page layout is gated by `REACT_ENABLE_NEW_ROOM_PAGE`.
- **Room management** — create a room, bulk-edit selected rooms, select subsets of rows and delete images.
- **Wallpapers admin** — create, edit, delete and reorder (drag & drop) wallpapers, mark a default one, attach them to location-tree nodes, see how many rooms each node covers, and toggle the Wi-Fi QR code on the image.
- **Image library (Gallery)** — upload, preview and pick images for wallpapers.
- **Location tree editing** — add cities, sort and multi-select tree nodes.
- **Role-based access** — page guards check the user's groups against read-only, read-write, public-description and wallpaper-admin roles.
- **Bilingual UI** (ru/en), error boundary per layout block, toasts for API errors.

## Getting started

Requirements: Node.js >= 18.18.2 (`.nvmrc` pins 22.15.1), npm >= 10.3.0.

```bash
npm ci
cp .env.example .env      # fill in the values, see the table below
npm run start             # dev server on http://localhost:3000
```

Other scripts:

```bash
npm run build             # production build to build/
npm run type-check        # tsc --noEmit
npm run eslint            # lint src
npm run stylelint         # lint styles
npm run format            # prettier
```

The dev server proxies `/back` to `CONFIG_API_PROXY_URL`, so a backend (or a stub) must be reachable for the app to render data.

## Environment variables

| Variable | Purpose |
| --- | --- |
| `REACT_APP_NAME` | Application name, used for RUM/error-counter projects and the static-assets path |
| `REACT_APP_VERSION` | Version reported by `/app-info` and the assets path |
| `REACT_APP_DEPLOY_FROM_BRANCH` | Set on branch builds; switches the base path to a preview CDN folder |
| `REACT_Y_METRIKA_ID` | Yandex Metrika counter id |
| `REACT_CSP_NONCE` | Placeholder replaced with a response nonce at deploy time |
| `REACT_ENABLE_NEW_ROOM_PAGE` | Feature flag for the new room page layout |
| `CONFIG_HOST` | Host the Vite dev server binds to |
| `CONFIG_API_PROXY_URL` | Backend base URL for the `/back` dev proxy |
| `CONFIG_SSL_CRT_FILE` / `CONFIG_SSL_KEY_FILE` | Optional local HTTPS certificate paths |
| `CONFIG_OAUTH_TOKEN` | OAuth token used by the Playwright suite |

## Tests and linting

```bash
npm run test              # Playwright, Desktop FHD + Desktop HD projects
npm run test-ui
npm run test-update-screenshots   # regenerate reference screenshots in Docker (Linux)
npm run test-docker
```

Playwright replays recorded API traffic from `tests/__har__`, so the suite runs without a backend; recordings are refreshed with `npm run test-har`. Reference screenshots live in `tests/__screenshots__/linux` and are compared per project/viewport.

## Notes

Extracted from the internal monorepo for portfolio purposes; some internal integrations are stubbed. Deploy descriptors were sanitized: registry hosts, vault secret handles, OAuth client ids, the internal package registry and internal hostnames were replaced with placeholders, and `.env` files are not published — use `.env.example` as a starting point.
