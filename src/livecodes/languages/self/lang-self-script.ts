/* eslint-disable no-console */
import { selfBaseUrl } from '../../vendors';
import { createLoadingReporter, runCompiler } from '../wasm-runtime';
import { createWorkerRunner, type Runner } from '../worker-runner';

// Self runs on @live-codes/self, a TypeScript port of the Self interpreter with the core Self world
// embedded in its IIFE bundle. The interpreter keeps one warm world per realm and state persists
// between runs, so it runs in a worker of its own. A program that never returns cannot be
// interrupted, so Stop discards the worker rather than trying to stop the run inside it.
const SCRIPT_TYPE = 'text/self';

interface RunResult {
  output: string | null;
  error: string | null;
  exitCode: number | null;
}

interface SelfApi {
  ready: boolean;
  failed: boolean;
  input: string;
  output: string | null;
  error: string | null;
  exitCode: number | null;
  loaded: Promise<void>;
  run: (input?: string) => Promise<RunResult>;
}

declare const window: Window & {
  livecodes: Record<string, SelfApi>;
};

const getWorkerSrc = () => String.raw`
importScripts(${JSON.stringify(selfBaseUrl + 'dist/self.global.js')});

const escapeSelfString = (value) =>
  String(value)
    .replace(/\\/g, '\\\\')
    .replace(/'/g, "\\'")
    .replace(/\r/g, '\\r')
    .replace(/\n/g, '\\n');

let runtime = null;

const getRuntime = async () => {
  runtime = runtime || (await self.selfTs.createInterpreter());
  return runtime;
};

addEventListener('message', async (event) => {
  const { id, code, input } = event.data;
  try {
    const interpreter = await getRuntime();
    // Expose the input to Self programs as the lobby's stdin string slot.
    const preamble = "lobby _AddSlots: (| stdin = '" + escapeSelfString(input ?? '') + "' |).";
    const loaded = await interpreter.run(preamble);
    if (loaded.errors && loaded.errors.length) {
      postMessage({
        id,
        result: { output: loaded.output, errors: loaded.errors, exitCode: loaded.exitCode },
      });
      return;
    }
    const result = await interpreter.run(code);
    // Show the value of the final expression when the program printed nothing, like a REPL.
    const output = result.output || (result.result ? '=> ' + result.result + '\n' : '');
    postMessage({
      id,
      result: {
        output,
        errors: result.errors || [],
        exitCode: result.exitCode,
      },
    });
  } catch (error) {
    postMessage({ id, error: String((error && error.message) || error) });
  }
});

getRuntime().then(
  () => postMessage({ type: 'ready' }),
  (error) => postMessage({ type: 'error', message: String((error && error.message) || error) }),
);
`;

// A single run is normally quick; a long timeout guards against hangs (e.g. an infinite loop in the
// user program) by killing and respawning the worker.
const RUN_TIMEOUT_MS = 120000;

/**
 * Reads the program out of the result page.
 *
 * The result page writes the code inline as the `innerHTML` of a `<script type="text/self">`
 * element: core forces `singleFile` for non-module script types, so the tag never points at
 * `./script.js`.
 */
const readCode = () => {
  let code = '';
  document
    .querySelectorAll<HTMLScriptElement>(`script[type="${SCRIPT_TYPE}"]`)
    .forEach((script) => {
      code += `${script.textContent ?? ''}\n`;
    });
  return code;
};

const setResult = (
  input: string,
  output: string | null,
  error: string | null,
  exitCode: number | null,
): RunResult => {
  selfApi.input = input;
  selfApi.output = output;
  selfApi.error = error;
  selfApi.exitCode = exitCode;
  selfApi.ready = true;

  if (error != null) {
    console.error(error);
  } else if (output != null) {
    console.log(output);
  }
  return { output, error, exitCode };
};

window.livecodes.self ??= {} as SelfApi;

const selfApi = window.livecodes.self;
selfApi.ready = false;
selfApi.failed = false;
selfApi.input ??= '';

let workerRunner: Runner | null = null;
let initPromise: Promise<void> | null = null;

// The result runs in an iframe; post status updates to the app origin.
const postLoading = createLoadingReporter();

/** Start (once) downloading the interpreter, showing the loading indicator while it happens. */
const ensureLoaded = (runner: Runner): Promise<void> => {
  let init = initPromise;
  if (!init) {
    selfApi.failed = false;
    selfApi.ready = false;
    init = (async () => {
      postLoading(true);
      try {
        await runner.ensureReady();
      } finally {
        postLoading(false);
      }
    })().catch((error: Error) => {
      // Reset so a later run can retry the download.
      initPromise = null;
      selfApi.failed = true;
      throw error;
    });
    // The failure is surfaced through `run`; do not also report it unhandled.
    init.catch(() => undefined);
    initPromise = init;
  }
  return init;
};

selfApi.loaded = new Promise<void>((resolve, reject) => {
  const interval = setInterval(() => {
    if (selfApi.failed) {
      clearInterval(interval);
      reject(new Error(selfApi.error || 'Failed to initialize the Self interpreter'));
    } else if (selfApi.ready) {
      clearInterval(interval);
      resolve();
    }
  }, 50);
});
// Surface the failure through `run` and `loaded` without also reporting an unhandled rejection.
selfApi.loaded.catch(() => undefined);

selfApi.run = async (input?: string) => {
  const source = readCode();
  const stdin = `${input ?? selfApi.input ?? ''}`;
  if (!source.trim()) {
    // Loud on purpose: an empty program and a result page whose code could not be located look
    // identical from the outside otherwise, and the second is a bug.
    console.error('[self] no code to run — no program script found on the result page');
    return setResult(stdin, null, null, null);
  }

  const runner = (workerRunner ??= createWorkerRunner({
    getWorkerSrc,
    label: 'Self',
    timeoutMs: RUN_TIMEOUT_MS,
  }));

  return runCompiler(runner, ensureLoaded, source, stdin, setResult);
};

window.addEventListener('load', async () => {
  postLoading(true);
  await selfApi.run();
  postLoading(false);
});
