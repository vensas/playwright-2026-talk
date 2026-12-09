import { startContainers, stopContainers } from './testcontainers';

// UI mode does not run setup projects by itself. Thus in UI mode this global
// setup starts the containers, and the function that it returns stops them.
export default async function globalSetup() {
  await startContainers();
  return async () => {
    await stopContainers();
  };
}
