DO write all slides, code and comments in ASD-STE100 (Simplified Technical English).
DO keep `AGENTS.md` and `README.md` up to date with the latest implementations.
DO regenerate the PDF with `./generate-docs.sh` after each change to a document YAML.
DO ask before you change the talk content — the speaker decides what goes on a slide.
DO NOT put the content of `AGENTS.md` in the presentation.
DO NOT commit, push or open a pull request without a request from the user.

## The talk

"Playwright Beyond the Happy Path — E2E tests, accessibility and MCP in practice."
An update of the Webworker Meetup Saar 11/2025 talk (`../webworker-meetup-saar-11-2025-playwright`).

- Audience: developers. The talk is code first. The deck is English.
- **Current event: IT-Tage 2026, Frankfurt** (Kap Europa), **Wednesday 9 December 2026,
  16:00–16:45**. A 45 minute slot. The audience is broad, not only .NET developers. This is
  why the .NET block is one slide.
- Earlier event: .NET User Group Karlsruhe, 24 September 2026. That deck is finished.
  **Do not change it** — not its YAML and not its PDF.

### Three decks

| Deck | File | Slides | Purpose |
|---|---|---|---|
| Talk deck (current) | `playwright-beyond-the-happy-path-it-tage-2026-12-09` | 21 | IT-Tage, 2026-12-09. The PDF starts with the conference title page, then the English cover with no label. 45 minutes, including an MCP demo slot. No Demo callouts. |
| Talk deck (earlier) | `playwright-beyond-the-happy-path-dnug-ka-2026-09-24` | 21 | .NET User Group Karlsruhe, 2026-09-24. Frozen. |
| Content pool | `playwright-content-pool` | 35 | Every slide. Not tied to an event. A new talk deck takes the slides that it needs from here. |

**Make a new slide in the pool first.** Then copy it into a talk deck. A talk deck holds no
slide that the pool does not have. A talk deck can leave out the `Demo` callout of a pool
slide — the IT-Tage deck leaves out all of them. All other blocks stay the same as in the pool.

The pool has the newest text of each slide. The Karlsruhe deck has an older text of some
slides. This is correct: that deck is frozen.

### The blocks of the IT-Tage deck

| Block | Slides | Subject |
|---|---|---|
| Frame | 1–4 | Cover, about me, what an E2E test covers (`test-scope`), the demo app |
| A · Tools and traces | 5–9 | UI mode, test folder ★, traces, artifacts in CI ★, test pyramid ★ |
| B · Mock or real | 10–13 | `page.route`, how to choose ★ (with the mock-or-real box), Compose ★, when to run ★ |
| C · More pages | 14 | Two pages in one context, two users in two contexts |
| D · Accessibility | 15 | axe-core as a gate |
| E · .NET | 16 | The same test in C#, and what is Node only (`dotnet-brief`) |
| F · AI and agents | 17–19 | The caveat ★, the MCP demo slot, playwright-cli `run-code` |
| Close | 20–21 | TL;DR with four take-aways (the fourth is AI), questions |

★ = a slide from a real project. **Personal experience is the reason for this talk.** All seven
of these slides are in the talk deck. If the talk must become shorter, cut a feature slide,
not one of these. The first candidate is UI mode (slide 5).

### The slides that the IT-Tage deck does not have

They stay in the pool: locators, codegen, test locks, Speedboard, isolated retries, Clock API,
ARIA snapshots, Test Agents, the outlook, the real backend (`real-backend`; its mock-or-real box
is on `mock-or-real-choice` now), the three long .NET slides (`dotnet`,
`dotnet-parity`, `dotnet-a11y`) and the MCP comparison (`mcp`). `dotnet-brief` replaces the
.NET slides. `mcp-demo` and `cli-run-code` replace `mcp`.

### Playwright Test features that .NET does not have

The pool slide `dotnet-parity` lists the full split. `dotnet-brief` gives it in one line. The pool also has slides for
test locks and isolated retries, and both carry a caveat line. Do not remove these lines: the
audience is a .NET user group, and the claim would otherwise be wrong for them. The talk deck
does not show these two features, thus the speaker says in one sentence what they are.

### Out of scope (the speaker decided this)

- **WebSocket mocking** — the demo app has no WebSocket feature. One line in the pool only.
- **Component testing** (1.62) — one line in the pool only.
- **WebAuthn passkeys** (1.61) — parking lot. One line in the pool only.

These three lines are on the `outlook` slide, which is in the pool and not in a talk deck.

## Documents

All documents use the **vensas-doc-generator** (`../vensas-doc-generator`). They do
**not** use Marp any more. The old Marp deck was deleted.

```
docs/
  playwright-beyond-the-happy-path-it-tage-2026-12-09.yaml   the current talk deck — 21 slides, theme dark
  playwright-beyond-the-happy-path-it-tage-2026-12-09.pdf    generated, do not edit
  playwright-beyond-the-happy-path-it-tage-2026-12-09.title.pptx  the conference title page (IT-Tage template, filled in)
  playwright-beyond-the-happy-path-it-tage-2026-12-09.title.pdf   the title page as PDF, 960 x 540 pt
  playwright-beyond-the-happy-path-dnug-ka-2026-09-24.yaml   the earlier talk deck — frozen, do not change
  playwright-beyond-the-happy-path-dnug-ka-2026-09-24.pdf    generated, frozen
  playwright-content-pool.yaml                               the content pool — 35 slides, theme dark
  playwright-content-pool.pdf                                generated, do not edit
  demo-script.md                                             the demo commands of the IT-Tage deck, with the slide numbers. Nothing more
  img/                                                       the screenshots and the meme on the slides
  avatar.jpg                                                 the photo on the about-me slide
  repo-qr.png                                                the QR code on the last slide
```

A talk deck gets an event suffix: `<name>-<event>-<date>`. The content pool has no suffix,
because there is one of it.

The YAML files are the only source of truth. Use `generate-docs.sh` in the repository
root after each change:

```sh
./generate-docs.sh              # the current talk deck and the pool
./generate-docs.sh slides       # only the current talk deck (IT-Tage)
./generate-docs.sh pool         # only the content pool
./generate-docs.sh dnug         # only the Karlsruhe deck — not part of a run with no target
./generate-docs.sh -v           # show the full generator output
```

A run with no target does not touch the Karlsruhe deck, because the generator rewrites the
YAML file each time that it runs.

### The conference title page

IT-Tage asks for its own title page in front of the speaker's deck. The template is from the
conference. The official session title is German: "Zuverlässige End-to-End-Tests mit
Playwright: Von lokalem Debugging bis CI/CD". The deck itself stays English.

When `docs/<deck>.title.pdf` exists, `generate-docs.sh` puts it in front of the generated
deck with `pdfunite` (poppler). Thus the IT-Tage PDF has 22 pages: the title page, then the
21 slides. The deck keeps its own English `cover` after the German title page, but without the
event `label`: the title page already names the event. The speaker uses the change of title on
stage — the talk grew after the submission. The page number on a slide counts only the slides, so PDF page = slide + 1.

The title page is not made on each run. After a change to the `.title.pptx`, make the PDF
again. **Export it with PowerPoint, not with LibreOffice.** The city graphic is an EMF image,
and LibreOffice draws it with a wrong green glow (the colors break). The `.odp` template has
no such fault, but the export must come from the `.pptx`. The template page is 720 x 405 pt,
thus Ghostscript scales it to the 960 x 540 pt of the deck:

```sh
# PowerPoint is sandboxed: it can only write into its own container folder.
OUT=~/Library/Containers/com.microsoft.Powerpoint/Data/title.pdf
osascript -e "tell application \"Microsoft PowerPoint\"
  open POSIX file \"$PWD/docs/playwright-beyond-the-happy-path-it-tage-2026-12-09.title.pptx\"
  save active presentation in POSIX file \"$OUT\" as save as PDF
  close active presentation saving no
end tell"
gs -q -sDEVICE=pdfwrite -dDEVICEWIDTHPOINTS=960 -dDEVICEHEIGHTPOINTS=540 -dFIXEDMEDIA -dPDFFitPage \
  -o docs/playwright-beyond-the-happy-path-it-tage-2026-12-09.title.pdf "$OUT"
```

Keep the title on two lines at 28 pt. At the 36 pt of the template it wraps into three lines
and touches the graphic.

The script finds its own directory, thus you can start it from any directory. It expects the
generator beside this repository. Set `DOC_GENERATOR_DIR` to give a different path. It prints
the page count of each PDF, and it stops with exit code 1 if a document fails.

If Puppeteer reports that it cannot find Chrome, run `npx puppeteer browsers install chrome`
in the generator repository. The script gives this hint when it sees the error.

### Slide YAML rules

- Deck level `theme: dark`. The theme is not set for each slide.
- A `content` slide renders its `title` as the big heading. Do **not** give a slide a `title`
  and also a `heading` block that is not the first block — this makes two headings. When the
  **first** block is a `heading`, the generator does not print the slide `title`. Thus a slide
  uses one of the two, not both.
- **The seven slides from real projects carry a kicker.** They have no slide `title`. Their
  first block is a `heading` with `label: From a real project` and the title. The label prints
  above the title in small orange capitals, and the heading keeps one rule. Do not use the
  `label` of a `text` block for this — a `text` label prints a second rule below the rule of
  the title.
- Block types: `heading`, `text`, `card-grid`, `flow`, `pricing`, `stats`, `table`, `steps`,
  `box`, `list`, `callout`, `cta`, `columns`, `code`, `mermaid`, `image`.
- **Keep the text short.** One idea per sentence. The audience reads a slide in a few seconds.
- A pool slide ends with a `callout` of variant `info`. Keep it to one or two sentences. Use
  title `Demo` when something runs on stage, and title `Walkthrough` when the speaker only
  shows and explains code. A slide from a real project ends with title `Recommendation`.
  One exception: a source footnote. The `axe` slide has a `text` block with small grey HTML
  after the callout, and it prints at the bottom of the slide.
- **The IT-Tage deck has no `Demo` callouts.** The speaker knows the demos. The commands
  stay on the pool slides. The `Recommendation` callouts stay in the deck.
- **The IT-Tage deck marks each demo slide** with a small "▶ Demo" badge in the top right corner
  (an absolute positioned `text` block, the last block of the slide), so the speaker remembers to
  switch to the terminal. The pool does not have the badge: there the `Demo` callout marks a demo.
  This is the second difference between a deck slide and its pool slide. `docs/demo-script.md`
  lists the same slides.
- A `box` item prints its text as plain text, not HTML. A `--` in it becomes a dash.
- Do not use `style: connector` on a `box`. It pushes the value to the right edge, and the
  value wraps. A plain `box` keeps the label and the text together.
- **Images.** Put an image in a `columns` block beside the content, and give it an `alt`.
  Keep the first `heading` block and the last `callout` outside the columns. The template
  limits an image to 400 px height. Use `widths: [6, 4]` for a narrow image (the app) and
  `[4, 6]` for a wide one (UI mode, the trace viewer). Crop a screenshot to the part that
  matters, because a small UI is not readable at the back of the room.
- **The screenshots in `docs/img/` are real.** Playwright made them against the demo app: the
  app (`app-cooldown.png`, `app-boom.png`, with `page.route`), UI mode (`ui-mode.png`, from
  `--ui-port`), the trace viewer (`trace-viewer.png`, from `show-trace --port`) and the
  failed axe test in the HTML report (`axe-error.png`, from `show-report --port`, with
  `ACCESSIBLE_MODE = false`). Make them again after a visual change to the app.
  Note: UI mode deletes `test-results/` when it starts — copy a trace away first.
- The pyramid on the `pyramid` slide is HTML in a `text` block, not an image. One container has
  one triangle `clip-path`, and the three levels are bands in it with a gap between them. Thus the
  sides stay straight. Do not clip each level by itself: the edges then do not line up.
- The scope diagram on the `test-scope` slide is HTML in a `text` block (CSS grid): three generic
  tiers (frontend, backend, database) and one bar for each type of test below them — unit,
  integration (backend with database) and E2E (the full stack). It uses the colors of the pyramid.
  It names no part of the demo app, because the app comes on the next slide.
  It has no callout. This is the second exception to the callout rule (the speaker decided this).
- The architecture diagram on the `demo-app` slide is HTML in a `text` block too: four tiers
  (tests, frontend, backend, database) with arrows. It replaces the stack table.
- The meme on `mock-or-real-choice` uses `widths: [5.2, 4.8]`, thus its height matches the two
  boxes on the left. The intro text sits above the columns.
- **Give a number on a slide its source.** The `axe` slide marks the claim with `*` and puts
  the sources in that footnote, with a link for each one. The links are live in the PDF.
- **Do not address the speaker in this callout.** Write a generic instruction that the
  speaker follows on stage and that a listener can also use later to do the same thing.
  Start with the command when there is one. Write "pnpm run test:ui — pick a locator with
  the mouse", not "Open UI mode and show the locator picker". Do not write "show", "tell
  the story" or "ask the audience".
- Each `Demo` was run before it went on a slide. Do not write a `Demo` that you did not run.
- **Watch the slide height.** A 16:9 slide holds about 18 lines of code plus two small
  blocks. If a slide has more, the title or the last block is cut off. Always look at the
  generated PDF page after a change.
- The generator rewrites the YAML file when it runs. It removes comments and quotation
  marks. Edit the file with a YAML parser, not with a text search for a quoted string.

## Demo project — "Deploy or Die"

A deployment game. Each deployment has a 50% success rate. After a deployment the user must
wait 30 seconds.

```
src/
  deploy-or-die-frontend/        React 19 + PrimeReact + Rspack, and the TypeScript tests
  deploy-or-die-backend/         ASP.NET Core minimal API (net10.0) + PostgreSQL 16
  deploy-or-die-dotnet-tests/    xUnit v3 + Microsoft.Playwright.Xunit.v3 (net10.0)
  deploy-or-die-apphost/         Aspire AppHost (net10.0), starts all three at once
```

### The Aspire AppHost

`src/deploy-or-die-apphost` starts PostgreSQL, the backend and the frontend with one
command (`dotnet run`, or `aspire run`). It is for a manual demo. No test needs it, and
`generate-docs.sh` does not use it. It is part of `src/deploy-or-die-backend/DeployOrDie.sln`.

- **Aspire has no Rspack resource type.** The frontend uses the generic
  `AddJavaScriptApp(...).WithPnpm()`, which runs the `dev` script — and that script starts
  `rspack serve`. `AddViteApp` is for Vite and does not fit here.
- **The ports stay fixed**: frontend 3000, backend 5000, both with `isProxied: false`. Do
  not let Aspire choose them. The frontend reads the backend URL in the browser from
  `window.BACKEND_URL` and falls back to `http://localhost:5000`, and the specs, the C#
  tests and slide 4 all name these two ports.
- `rspack.config.js` reads `process.env.PORT` and falls back to 3000, because the AppHost
  gives the port in `PORT`.
- The backend gets `ConnectionStrings__DefaultConnection` from the Aspire database
  resource. `db.Database.Migrate()` then makes the database and the schema at startup.
- **Aspire 17.** `Aspire.AppHost.Sdk` is obsolete (`ASPIRE012`). The AppHost project uses
  `Microsoft.NET.Sdk` with the packages `Aspire.Hosting.AppHost` and `Aspire.Hosting.Dotnet`.
  The backend uses `AddDotnetProject` with the path to its `.csproj`, not the obsolete
  `AddProject<Projects.…>`. Thus the AppHost has no `ProjectReference` to the backend. The
  backend keeps its `http` launch profile, and `WithEndpoint("http", …)` sets port 5000 and
  `IsProxied = false` on it. The dashboard and DCP come from the `aspire` CLI bundle, thus
  `dotnet run` needs the Aspire CLI 17 installed.

### Versions

| Component | Version | Note |
|---|---|---|
| `@playwright/test` | 1.63.0 | Test locks, `locator.visible()`, aria/screen trace snapshots. Pinned with `~1.63.0`: the slides say 1.63 |
| `@axe-core/playwright` | 4.14.1 | WCAG 2.2 AA scan |
| `Microsoft.Playwright.Xunit.v3` | 1.62.0 | The .NET bindings follow Node, one version behind |
| `Deque.AxeCore.Playwright` | 4.14.0 | axe-core for the C# accessibility test |
| Aspire (`Aspire.Hosting.*`) | 17.0.1 | The AppHost only |
| `primereact` | 10.9.9 | Pinned below 11 — v11 is a ground-up rewrite (headless components, new theme provider, drops the classic CSS theme files). Do not bump past the 10.x line without a full re-theme |
| Backend | net10.0 | The API |
| C# tests | net10.0 | Microsoft Testing Platform |

### Two switches drive the demos

`src/deploy-or-die-frontend/src/a11yMode.ts` holds both:

- `ACCESSIBLE_MODE` — **committed as `false`**. This is intentional. With `false` the app has
  three real WCAG defects (`button-name`, `color-contrast`, `label`) and `pnpm run test:a11y`
  **fails**. The speaker sets it to `true` on stage, and the test passes. Do not "repair"
  this by setting it to `true` in the repository.
- `COOLDOWN_SECONDS` — 30. The Clock API demo depends on this value.

### Test projects

`playwright.config.ts` divides the tests into projects:

- `mocked` — every spec except `deploy-full-stack.spec.ts`. Needs no container. This includes
  `multiple-pages.spec.ts` (slide 14): two tabs in one context, and two users in two contexts.
- `full` — only `deploy-full-stack.spec.ts`: the full stack, with the real backend and the real
  database. Needs Docker Compose. It depends on the
  `containers` setup project.
- `containers` — a setup project (`playwright/containers.setup.ts`). It starts PostgreSQL and the
  backend. Its teardown project `containers-teardown` stops them after the run.
- `firefox`, `webkit`, `mobile` — the mocked specs on other engines.

The `tests/` folder holds only the specs. The test infrastructure is in `playwright/`: the
setup and teardown projects, `testcontainers.ts` and `docker-compose.integration.yml`.

**The project names.** The `full` project was called `integration`. It is an E2E test of the full
stack, not an integration test in the sense of slide 3 (backend with database). Thus the name is
`full`, and the mocked project is `mocked`: both are E2E tests, only the backend differs.

**The containers start only for the `full` project.** There is no global setup and no
`SKIP_CONTAINERS` any more. Only `full` depends on the `containers` setup project, thus
`--project=mocked` and UI mode start no container until a full-stack test runs.

**UI mode is different.** UI mode does not run setup projects by itself, and it selects the first
project by default. Thus `mocked` is the first project. In UI mode (`--ui` or `--ui-port`) the
config removes the two `containers` projects, `full` has no dependency, and the global setup
`playwright/ui-mode.global-setup.ts` starts the containers on the first test run. It stops them
when UI mode closes. The config gives the mode to the workers in `PW_UI_MODE`, because only the
main process gets the `--ui` argument.

A Ctrl+C can stop the process before the containers are down. Thus `startContainers()` first
removes the containers of an earlier run when it finds the state file.

The setup project runs in a worker, and the full-stack tests run in other workers. A change to
`process.env` does not get from one worker to another. Thus the setup writes the backend URL to
`playwright/.containers.json` (git ignores it), and `backendUrl()` from `playwright/testcontainers.ts`
reads it in the spec. The teardown reads the same file, stops the Compose project
`deploy-or-die-full` and deletes the file.

`test:retries` passes `--retries=2` on the command line. Do **not** use `CI=1` for this: the
config sets `reuseExistingServer: !process.env.CI`, so with `CI=1` Playwright refuses to start
while the dev server already runs on port 3000 — which it always does on stage.

### Commands

```sh
# Frontend and TypeScript tests
cd src/deploy-or-die-frontend
pnpm install
pnpm run dev                 # the app on http://localhost:3000
pnpm run test:mocked         # 19 tests, about 10 s, no containers (1 fails by design, see above)
pnpm run test:a11y           # the accessibility demo
pnpm run test:clock          # the Clock API demo
pnpm run test:retries        # the isolated-retries demo (1 red on purpose)
pnpm run test:full           # 4 tests against the full stack, about 20 s (the first run builds the image)
pnpm run test:ui             # UI mode
pnpm run test:report         # the HTML report with Speedboard and Timeline

# C# tests — the frontend must run on port 3000
cd src/deploy-or-die-dotnet-tests/DeployOrDie.E2E.Tests
dotnet test                  # 5 tests, 1 red by design
```

`global.json` in `src/deploy-or-die-dotnet-tests` selects the Microsoft Testing Platform
runner. Without it, `dotnet test` fails on the .NET 10 SDK, because xunit.v3 v4 does not
support the VSTest target.

The C# tests need their own browser download:

```sh
pwsh bin/Debug/net10.0/playwright.ps1 install chromium
```

### The stored trace

`src/deploy-or-die-frontend/demo/demo-trace.zip` is the trace for the traces demo (slide 7). It is
the trace of the first test in `deploy-failure.spec.ts` — the same test as `docs/img/trace-viewer.png`.
It is in the repository because UI mode empties `test-results/`, and each run replaces it.
To make it again:

```sh
cd src/deploy-or-die-frontend
pnpm exec playwright test --project=mocked deploy-failure
cp test-results/deploy-failure-*-ssage-when-deployment-fails-mocked/trace.zip demo/demo-trace.zip
```

### The MCP demo (slide 18)

`src/deploy-or-die-frontend/.mcp.json` is the config that the slide shows: the MCP server that comes
with Playwright (`npx playwright mcp`, 1.63.0, headed). The demo runs Claude Code with it:

```sh
cd src/deploy-or-die-frontend
claude --mcp-config .mcp.json "Open http://localhost:3000 with the Playwright MCP tools. Test the error path of the deploy form. Write the test as tests/agent-error-path.spec.ts."
```

A test run on 2026-12-09 took almost 7 minutes. The agent wrote two tests: one passed, one failed on a
`getByText(..., { exact: true })` that the agent found itself. Do not commit the spec that the agent
writes: it changes the test count. The MCP server writes its output to `.playwright-mcp/` (git
ignores it).

### The playwright-cli snippet

`src/deploy-or-die-frontend/agent-snippets/cooldown.js` is the code on the `cli-run-code`
slide. It mocks the API, installs the clock, deploys, and runs the 30 second cooldown in one
call. The app must run on port 3000:

```sh
npm install -g @playwright/cli@latest
cd src/deploy-or-die-frontend
playwright-cli open --headed http://localhost:3000
playwright-cli run-code --filename=agent-snippets/cooldown.js
# {"during":"Next deploy in 30s","after":"Deploy Now 🚀"}
```

The snippet waits for the answer before it moves the clock, and it uses `runFor`, not
`fastForward`: `fastForward` jumps over the interval ticks, and there is no retrying `expect`
outside the test runner.

The MCP demo slot (`mcp-demo`) uses the MCP server that comes with Playwright:
`npx playwright mcp` (1.63.0, the same version as the tests).

### Container runtime

The project was made and tested on macOS with Podman. `playwright/testcontainers.ts` switches to
`podman compose` when Testcontainers fails, and it disables Ryuk for Podman.

### Known issue: Firefox fails from an editor's integrated terminal (macOS)

The bundled Firefox from `npx playwright install firefox` fails every launch with "Could not
find profile folder" when the shell it runs in belongs to an app without macOS Full Disk
Access — for example VS Code's integrated terminal. It works fine from a terminal app that
already has Full Disk Access (for example Ghostty). This is
[microsoft/playwright#42768](https://github.com/microsoft/playwright/issues/42768): the
bundled Firefox shares its app-data folder with the real Firefox, and macOS TCC protects
that folder — access is granted per responsible app, not per user.

Fix: System Settings → Privacy & Security → Full Disk Access → enable your editor's app (for
example "Visual Studio Code"), or run `pnpm run test` from a terminal that already has the
grant. Not a project bug, and the `firefox` project is not part of the stage demo.

## Research notes

`docs/playwright-2026-talk.md` is a research file. **It stops at Playwright 1.61.** Versions
1.62 and 1.63 are not in it, but they are in the talk. Check the release notes before you
use a version claim from that file.

`docs/playwright-talk-abstract-de.md` holds the German abstract for the call for papers. The
abstract stays German. The slides are English.
