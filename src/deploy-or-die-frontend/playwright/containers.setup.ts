import { test as setup } from '@playwright/test';
import { startContainers } from './testcontainers';

// A setup project, not a global setup: only the "full" project depends
// on it. Thus the mocked tests start no containers, and the setup step shows
// in UI mode, in the HTML report and in the trace.
setup('start the backend and the database', async () => {
  // The first start builds the backend image. This can take some minutes.
  setup.setTimeout(5 * 60_000);
  await startContainers();
});
