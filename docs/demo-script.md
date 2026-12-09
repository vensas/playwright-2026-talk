# Demo script - IT-Tage 2026

| Slide | Command |
|---|---|
| 4 | `aspire run` (in the repository root) |
| 5 | `cd src/deploy-or-die-frontend` — all commands from here on run in this folder<br>`pnpm run test:ui` |
| 7 | `pnpm exec playwright show-trace demo/demo-trace.zip`<br>ARIA tree: ⚙ (top right) → Display Aria, then click an action |
| 10 | `pnpm run test:mocked` |
| 12 | `pnpm run test:full` |
| 14 | `pnpm run test:mocked multiple-pages` |
| 15 | `pnpm run test:a11y`, set `ACCESSIBLE_MODE = true` in `src/a11yMode.ts`, `pnpm run test:a11y` |
| 18 | `claude "Open http://localhost:3000 with the Playwright MCP tools. Test the error path of the deploy form. Write the test as tests/agent-error-path.spec.ts." --mcp-config .mcp.json` |
| 19 | `playwright-cli open --headed http://localhost:3000`<br>`playwright-cli run-code --filename=agent-snippets/cooldown.js` |
