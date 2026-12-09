import { test as teardown } from '@playwright/test';
import { stopContainers } from './testcontainers';

// Runs after all the projects that depend on the "containers" setup project.
teardown('stop the backend and the database', async () => {
  teardown.setTimeout(2 * 60_000);
  await stopContainers();
});
