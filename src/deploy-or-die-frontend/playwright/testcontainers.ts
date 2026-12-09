import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { DockerComposeEnvironment, getContainerRuntimeClient } from 'testcontainers';

/**
 * Starts and stops the real backend and the real database for the
 * "full" project.
 *
 * The setup project and the teardown project run in worker processes. The
 * tests of the "full" project run in other workers. A change to `process.env` in one
 * worker does not get to the other workers. Thus the setup writes the
 * backend URL into a state file, and the tests and the teardown read it.
 */

const COMPOSE_DIR = path.resolve(__dirname);
const COMPOSE_FILE = 'docker-compose.integration.yml';
const PROJECT_NAME = 'deploy-or-die-full';
const STATE_FILE = path.join(COMPOSE_DIR, '.containers.json');

type State = {
  apiUrl: string;
  /** true when Testcontainers failed and `podman compose` started the containers. */
  manualCompose: boolean;
};

export async function startContainers(): Promise<void> {
  // A run that stopped too early (for example Ctrl+C in UI mode) can leave
  // containers and the state file. Remove them before the next start.
  if (readState()) {
    console.log('🧹 Removing the containers of an earlier run...');
    await stopContainers().catch((error) => console.log('⚠️  Cleanup failed:', error));
  }

  console.log('🐳 Starting Docker Compose environment...');

  // Disable Ryuk for Podman compatibility. The teardown project removes the containers.
  process.env.TESTCONTAINERS_RYUK_DISABLED = 'true';

  let state: State;
  try {
    const environment = await new DockerComposeEnvironment(COMPOSE_DIR, COMPOSE_FILE)
      .withProjectName(PROJECT_NAME)
      .up();
    const backendPort = environment.getContainer('backend-1').getMappedPort(5000);
    state = { apiUrl: `http://localhost:${backendPort}`, manualCompose: false };
  } catch (error) {
    console.log('⚠️  Testcontainers failed, trying manual podman compose...', error);

    execSync(`podman compose -p ${PROJECT_NAME} -f ${COMPOSE_FILE} up -d`, {
      stdio: 'inherit',
      cwd: COMPOSE_DIR,
    });

    // The output is like "0.0.0.0:54321" or "127.0.0.1:54321".
    const portOutput = execSync(`podman port ${PROJECT_NAME}-backend-1 5000`, {
      cwd: COMPOSE_DIR,
      encoding: 'utf-8',
    }).trim();
    const backendPort = portOutput.split('\n')[0].split(':').pop();
    state = { apiUrl: `http://localhost:${backendPort}`, manualCompose: true };
  }

  fs.writeFileSync(STATE_FILE, JSON.stringify(state, null, 2));
  console.log(`✅ Environment ready! Backend at ${state.apiUrl}`);

  // Give the backend time to apply the migrations.
  await new Promise((resolve) => setTimeout(resolve, 3000));
}

export async function stopContainers(): Promise<void> {
  const state = readState();
  if (!state) {
    return;
  }

  console.log('🧹 Stopping Docker Compose environment...');
  if (state.manualCompose) {
    execSync(`podman compose -p ${PROJECT_NAME} -f ${COMPOSE_FILE} down -v`, {
      stdio: 'inherit',
      cwd: COMPOSE_DIR,
    });
  } else {
    const client = await getContainerRuntimeClient();
    await client.compose.down(
      { filePath: COMPOSE_DIR, files: COMPOSE_FILE, projectName: PROJECT_NAME },
      { timeout: 0, removeVolumes: true },
    );
  }

  fs.rmSync(STATE_FILE, { force: true });
  console.log('✅ Cleanup complete');
}

/** The URL of the backend that the setup project started. */
export function backendUrl(): string {
  const state = readState();
  if (!state) {
    throw new Error(
      'No backend URL. Run the full-stack tests with --project=full, ' +
        'so that the "containers" setup project starts the backend first.',
    );
  }
  return state.apiUrl;
}

function readState(): State | null {
  if (!fs.existsSync(STATE_FILE)) {
    return null;
  }
  return JSON.parse(fs.readFileSync(STATE_FILE, 'utf-8')) as State;
}
