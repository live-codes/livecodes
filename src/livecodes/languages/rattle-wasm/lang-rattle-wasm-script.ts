/* eslint-disable no-console */
import { getErrorMessage } from '../../utils/utils';
import { rattleWasmBaseUrl } from '../../vendors';
import { createLoadingReporter } from '../wasm-runtime';
import { createWorkerRunner, type Runner } from '../worker-runner';

const SCRIPT_TYPE = 'text/rattle-wasm';
const RUN_TIMEOUT_MS = 60000;

interface RattleWasmSettings {
  args?: string[];
}

interface RunResult {
  input: string;
  output: string | null;
  error: string | null;
  exitCode: number | null;
}

interface WorkerResult {
  output: string;
  stderr: string;
  errors: string[];
  exitCode: number | null;
}

interface RattleWasmApi {
  ready: boolean;
  failed: boolean;
  input: string;
  output: string | null;
  error: string | null;
  exitCode: number | null;
  loaded: Promise<void>;
  init: Promise<void> | null;
  evaluation?: number;
  runner?: Runner<WorkerResult>;
  settings?: Record<string, RattleWasmSettings>;
  run: (input?: string) => Promise<RunResult>;
}

declare const window: Window & {
  livecodes: Record<string, RattleWasmApi>;
};

const getWorkerSrc = () => `
importScripts(${JSON.stringify(rattleWasmBaseUrl + 'dist/rattle-wasm.global.js')});

let compiler = null;

const getCompiler = () => {
  compiler =
    compiler ||
    self.rattleWasm.createCompiler({ baseUrl: ${JSON.stringify(rattleWasmBaseUrl + 'assets/')} });
  return compiler;
};

addEventListener('message', async (event) => {
  const { id, code, input, options } = event.data;
  try {
    const result = (await getCompiler()).run(code, input, (options && options.args) || []);
    postMessage({
      id,
      result: {
        output: result.output || '',
        stderr: result.stderr || '',
        errors: result.errors || [],
        exitCode: result.exitCode,
      },
    });
  } catch (error) {
    postMessage({ id, error: String((error && error.message) || error) });
  }
});

getCompiler().then(
  () => postMessage({ type: 'ready' }),
  (error) => postMessage({ type: 'error', message: String((error && error.message) || error) }),
);
`;

const reportLoading = createLoadingReporter();

window.livecodes.rattleWasm ??= {} as RattleWasmApi;

const rattleWasm = window.livecodes.rattleWasm;
const evaluation = (rattleWasm.evaluation ?? 0) + 1;
rattleWasm.evaluation = evaluation;
const isCurrent = () => rattleWasm.evaluation === evaluation;
rattleWasm.ready = false;
rattleWasm.failed = false;

const report = (
  input: string,
  output: string | null,
  error: string | null,
  exitCode: number | null,
): RunResult => {
  if (!isCurrent()) {
    return { input, output, error, exitCode };
  }
  rattleWasm.input = input;
  rattleWasm.output = output;
  rattleWasm.error = error;
  rattleWasm.exitCode = exitCode;
  rattleWasm.ready = true;

  if (output) {
    console.log(output.endsWith('\n') ? output.slice(0, -1) : output);
  }
  if (error) {
    console.error(error);
  }
  return { input, output, error, exitCode };
};

const getSettings = (): RattleWasmSettings => {
  const settings = rattleWasm.settings?.['rattle-wasm'];
  return settings != null && typeof settings === 'object' ? settings : {};
};

const getCode = () => {
  let code = '';
  document.querySelectorAll(`script[type="${SCRIPT_TYPE}"]`).forEach((script) => {
    code += `${script.textContent ?? ''}\n`;
  });
  return code;
};

const ensureLoaded = (runner: Runner<WorkerResult>): Promise<void> => {
  let init = rattleWasm.init;
  if (!init) {
    rattleWasm.failed = false;
    init = (async () => {
      reportLoading(true);
      try {
        await runner.ensureReady();
      } finally {
        reportLoading(false);
      }
    })().catch((error: Error) => {
      rattleWasm.init = null;
      throw error;
    });
    init.catch(() => undefined);
    rattleWasm.init = init;
  }
  return init;
};

rattleWasm.loaded = new Promise<void>((resolve, reject) => {
  const interval = setInterval(() => {
    if (rattleWasm.failed) {
      clearInterval(interval);
      reject(new Error(rattleWasm.error || 'Failed to load the Rattle compiler'));
    } else if (rattleWasm.ready) {
      clearInterval(interval);
      resolve();
    }
  }, 50);
});

rattleWasm.run = async (input?: string) => {
  const stdin = `${input ?? rattleWasm.input ?? ''}`;
  const code = getCode();
  if (!code.trim()) return report(stdin, null, null, null);

  const runner = (rattleWasm.runner =
    rattleWasm.runner ||
    createWorkerRunner<WorkerResult>({ getWorkerSrc, label: 'Rattle', timeoutMs: RUN_TIMEOUT_MS }));

  try {
    await ensureLoaded(runner);
  } catch (error) {
    if (isCurrent()) {
      rattleWasm.failed = true;
    }
    return report(stdin, null, `Error: ${getErrorMessage(error)}`, 1);
  }

  try {
    const result = await runner.run(code, stdin, getSettings());
    const errors = (result.errors || []).filter(Boolean);
    if (errors.length) {
      return report(stdin, null, errors.join('\n'), result.exitCode ?? 1);
    }
    return report(stdin, result.output, result.stderr.trim() || null, result.exitCode ?? 0);
  } catch (error) {
    return report(stdin, null, `Error: ${getErrorMessage(error)}`, 1);
  }
};

window.addEventListener('load', async () => {
  reportLoading(true);
  await rattleWasm.run(rattleWasm.input);
  reportLoading(false);
});
