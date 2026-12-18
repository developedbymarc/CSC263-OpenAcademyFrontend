# OpenAcademy Frontend

OpenAcademy is a role-based online learning platform frontend built with SvelteKit 3 and TypeScript. It provides course discovery and enrollment, instructor-led course authoring, quiz assessment, learning progress, platform administration, and content moderation.

The frontend communicates with an OpenAcademy backend through a generated OpenAPI client. Authentication is cookie-based and the server session is used to decide which role-specific interfaces are available.

## Features

- Student and instructor account registration and secure sign-in
- Searchable and filterable course catalogue
- Student course enrollment and lesson-based learning
- Automatic lesson completion and course progress tracking
- Instructor-created quizzes with configurable pass thresholds
- Immediate quiz scoring, pass/fail feedback, and attempt history
- Instructor course creation, publishing, unpublishing, and thumbnail uploads
- Student completion-rate reports for instructors
- Course and account management for administrators
- Root account management for administrators
- Moderator case queues, alerts, decisions, escalation, and banned-word rules
- Administrator reports with date ranges, platform metrics, and audit activity
- Profile, avatar, and signed-in-device management
- Responsive navigation and light/dark theme selection

## Supported roles

| Role | Primary capabilities |
| --- | --- |
| Student | Browse and enroll in courses, complete lessons, take quizzes, track progress, and request certificates |
| Instructor | Create and manage courses, lessons, images/videos, quizzes, pass thresholds, and student completion reports |
| Moderator | Review alerts and flagged cases, claim or resolve cases, and escalate complex cases to an administrator |
| Admin | Review platform reports, manage accounts and course status, create moderators, and resolve escalated cases |
| Root | Create and remove administrator accounts |

Public registration creates Student or Instructor accounts. Staff and Root accounts must be provisioned through the appropriate privileged account.

## Technology

- **SvelteKit 3** for routing, server rendering, and server actions
- **Svelte 5** with runes
- **TypeScript**
- **Vite 8**
- **Sass/CSS**
- **Svelte Superforms** and **Yup** for form state and validation
- **Carta Markdown** for lesson content rendering
- **OpenAPI-generated TypeScript client** for backend communication
- **Vitest** and **Playwright** for unit and browser tests
- **Node adapter** for production deployment

## Prerequisites

- Node.js 24 or later
- npm
- A running OpenAcademy backend API
- A Chromium-compatible browser for browser tests

## Environment variables

The application uses SvelteKit private environment variables:

| Variable | Default | Description |
| --- | --- | --- |
| `API_BASE_URL` | `https://localhost:7034` | Base URL of the OpenAcademy backend API |
| `ACCESS_COOKIE_NAME` | `AccessToken` | Name of the backend access-token cookie |
| `REFRESH_COOKIE_NAME` | `RefreshToken` | Name of the backend refresh-token cookie |

Set these before starting the app, for example:

```bash
export API_BASE_URL=http://localhost:7034
export ACCESS_COOKIE_NAME=AccessToken
export REFRESH_COOKIE_NAME=RefreshToken
```

The cookie names must match the backend JWT and refresh-token configuration. The backend must also permit requests from the frontend's origin and expose HTTPS-compatible cookies where applicable.

## Local development

```bash
npm ci
npm run dev
```

Open the URL printed by Vite, normally `http://localhost:5173`.

Keep the backend running separately and set `API_BASE_URL` to its reachable URL.

## Available commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create a production build in `build/` |
| `npm run preview` | Preview the production build locally |
| `npm run check` | Run Svelte and TypeScript diagnostics |
| `npm run check:watch` | Run diagnostics in watch mode |
| `npm run lint` | Check formatting and ESLint rules |
| `npm run format` | Format the project with Prettier |
| `npm test` | Run the complete unit test suite once |
| `npm run test:unit` | Start Vitest in watch or interactive mode |

## Docker

Build and run the production image:

```bash
docker build -f Containerfile -t openacademy/frontend .
docker run --rm -p 3000:3000 \
  -e API_BASE_URL=https://backend.example.com \
  -e ACCESS_COOKIE_NAME=AccessToken \
  -e REFRESH_COOKIE_NAME=RefreshToken \
  openacademy/frontend
```

The container listens on `0.0.0.0:3000`. Override `HOST` or `PORT` if needed.

The GitHub Actions workflow builds `Containerfile` for pull requests and publishes:

- `ghcr.io/developedbymarc/csc263-openacademyfrontend:latest`
- `ghcr.io/developedbymarc/csc263-openacademyfrontend:<commit-sha>`

The published image is only pushed for changes on `main`.

## Project structure

```text
src/
├── lib/
│   ├── api/                 Generated OpenAPI client and models
│   ├── components/          Shared navigation, forms, buttons, and cards
│   ├── pages/               Reusable page-level UI sections
│   ├── server/              Backend API and authentication helpers
│   ├── types/               Frontend entity types
│   └── utils/               Role, status, Markdown, and form helpers
└── routes/
    ├── auth/                Registration, login, logout, and password flows
    ├── explore/             Public course catalogue and course summaries
    └── (private)/           Authenticated course, dashboard, and settings routes
static/                      Static public assets
Containerfile                Production container build
vite.config.ts               Vite, SvelteKit, adapter, and test configuration
```

## Application flow

### Course discovery and learning

1. Visitors browse `/explore` and open a course summary.
2. Students enroll from the course summary.
3. Enrolled students open lessons, mark completed work, and take module quizzes.
4. Progress percentages update from course, module, and lesson completion data.

### Course authoring

1. Instructors open **Create** and add course details, modules, and lessons.
2. Optional JPEG or PNG thumbnails are uploaded and converted by the backend.
3. Instructors publish or unpublish courses and add quizzes to modules.
4. Student completion reports are available from the course page.

### Platform operations

1. Admins use dashboard reports to monitor platform activity.
2. Admins manage account and content status and maintain Moderator accounts.
3. Moderators handle alerts and flagged cases, resolving clear violations or escalating complex cases.
4. Admins review escalated cases and document final decisions.

## Testing and quality checks

Run the same checks used for local validation:

```bash
npm run check
npm run lint
npm test
npm run build
```

Browser tests use Playwright through Vitest's browser mode. If Chromium is not already installed in your environment, install it with:

```bash
npx playwright install chromium
```

## Backend contract

The generated client in `src/lib/api` is derived from the backend OpenAPI contract. When the backend API changes:

1. Update or regenerate the client under `src/lib/api`.
2. Review generated models and API method names.
3. Update server loaders/actions that consume affected endpoints.
4. Run `npm run check`, `npm test`, and `npm run build`.

Do not edit generated files without knowing which OpenAPI generation step owns them.

## Deployment notes

- Run the frontend behind the same cookie/domain policy used by the backend.
- Set `API_BASE_URL` to the backend URL reachable from the frontend server.
- Configure HTTPS and secure cookie behavior in the backend.
- Ensure the container has network access to the backend.
- Use a reverse proxy or platform routing to expose port 3000.
- Test sign-in, refresh, logout, and role restrictions after deployment.

## License

This project is licensed under the GNU Affero General Public License v3.0. See `LICENSE` for details.
