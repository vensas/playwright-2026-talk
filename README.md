# Playwright Beyond the Happy Path

Slides and demo project for the 2026 Playwright talk.

**E2E tests, accessibility and MCP in practice.** Sven Hennessen · vensas GmbH

## Slides

| Deck | PDF | Source | Content |
|------|-----|--------|---------|
| IT-Tage 2026 | [PDF](docs/playwright-beyond-the-happy-path-it-tage-2026-12-09.pdf) | [YAML](docs/playwright-beyond-the-happy-path-it-tage-2026-12-09.yaml) | **The current talk deck** for IT-Tage 2026 in Frankfurt, 9 December 2026, 16:00–16:45. |
| .NET User Group Karlsruhe | [PDF](docs/playwright-beyond-the-happy-path-dnug-ka-2026-09-24.pdf) | [YAML](docs/playwright-beyond-the-happy-path-dnug-ka-2026-09-24.yaml) | The talk deck for 24 September 2026. |
| Content pool | [PDF](docs/playwright-content-pool.pdf) | [YAML](docs/playwright-content-pool.yaml) | **Every slide**, not tied to an event. A talk deck takes the slides that it needs from here. |

The YAML files are the single source of truth. One command generates the PDFs:

```sh
./generate-docs.sh              # the current talk deck and the pool
./generate-docs.sh slides       # only the current talk deck
./generate-docs.sh pool         # only the content pool
./generate-docs.sh dnug         # only the Karlsruhe deck
```

The IT-Tage PDF starts with the title page of the conference (`docs/*.title.pdf`). The script
puts it in front of the deck. This needs `pdfunite` from poppler.

## Demo project: "Deploy or Die"

A deployment game. Each deployment has a 50% success rate. After a deployment you must wait
30 seconds — this cooldown is the subject of the Clock API demo.

### Frontend and TypeScript tests

```sh
cd src/deploy-or-die-frontend
pnpm install
npx playwright install chromium

pnpm run dev                 # the app on http://localhost:3000
pnpm run test:mocked         # 19 tests, about 10 s, no containers
pnpm run test:full           # 4 tests against the full stack, about 20 s (the first run builds the image)
pnpm run test:ui             # UI mode
pnpm run test:report         # the HTML report with Speedboard and Timeline
```

### playwright-cli

The snippet on the `run-code` slide is in `agent-snippets/cooldown.js`. The app must run on
port 3000.

```sh
npm install -g @playwright/cli@latest
playwright-cli open --headed http://localhost:3000
playwright-cli run-code --filename=agent-snippets/cooldown.js
```

### Backend

The full-stack tests start the backend and PostgreSQL with Docker Compose. To run the
backend alone:

```sh
cd src/deploy-or-die-backend
docker compose up -d
cd DeployOrDie.Api && dotnet run     # the API on http://localhost:5000
```

### All three at once, with Aspire

The Aspire AppHost starts PostgreSQL, the backend and the frontend together. Use it for a
manual demo — the tests do not need it.

```sh
cd src/deploy-or-die-apphost
dotnet run                           # or: aspire run
```

The ports stay the same as above: the frontend on 3000, the backend on 5000. The dashboard
prints its own URL with a login token. Aspire stops the containers again when you stop it.

### C# tests

The frontend must run on port 3000.

```sh
cd src/deploy-or-die-dotnet-tests/DeployOrDie.E2E.Tests
dotnet build
pwsh bin/Debug/net10.0/playwright.ps1 install chromium
dotnet test                  # 5 tests, 1 red by design
```

## One test fails on purpose

Both `pnpm run test:mocked` and the C# `dotnet test` report **one failed test**: the WCAG scan in
`tests/accessibility.spec.ts`. This is intentional and it is the accessibility demo.

`src/deploy-or-die-frontend/src/a11yMode.ts` holds the switch:

```ts
export const ACCESSIBLE_MODE = false;
```

With `false` the deploy form has three real WCAG defects:

| axe-core rule    | Defect                                                     | WCAG  |
|------------------|------------------------------------------------------------|-------|
| `label`          | The environment field has no label                         | 4.1.2 |
| `button-name`    | The history button has only an icon and no name            | 4.1.2 |
| `color-contrast` | The hint text has a contrast of 1.9:1, and 4.5:1 is needed | 1.4.3 |

Set the value to `true` and all 19 tests pass. This is the red to green step on stage.

## Versions

| Component                       | Version                             |
|---------------------------------|-------------------------------------|
| `@playwright/test`              | 1.63.0                              |
| `@axe-core/playwright`          | 4.14.1                              |
| `Microsoft.Playwright.Xunit.v3` | 1.62.0                              |
| `Deque.AxeCore.Playwright`      | 4.14.0                              |
| Backend                         | .NET 10                             |
| C# tests                        | .NET 10, Microsoft Testing Platform |
| Aspire AppHost                  | Aspire 17.0.1 (needs the `aspire` CLI 17) |

## Note

Made and tested on macOS with Podman. The Testcontainers network behaviour can be different
with Docker.

The bundled Firefox fails with "Could not find profile folder" when run from a terminal app
without macOS Full Disk Access (for example VS Code's integrated terminal) — see the note in
`AGENTS.md`. The `firefox` project is not part of the stage demo.
