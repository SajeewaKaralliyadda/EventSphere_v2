/**
 * RSK-06 (Information Disclosure) — browser-safe logging.
 *
 * All application logging goes through this helper instead of calling `console` directly.
 * It forwards to the console only in a development build (`import.meta.env.DEV`); in a
 * production build every method is a no-op.
 *
 * Why: a raw `console.error(msg, err)` on an API/auth failure can print the Axios error,
 * which carries `config.data` (the request body — e-mail and other PII) and
 * `response.data` (server detail), straight into the end user's browser console. Gating on
 * the dev build keeps that detail out of production entirely while preserving local
 * debugging.
 */
const isDev: boolean = import.meta.env.DEV;

type LogArgs = unknown[];

export const logger = {
  log: (...args: LogArgs): void => {
    if (isDev) console.log(...args);
  },
  info: (...args: LogArgs): void => {
    if (isDev) console.info(...args);
  },
  warn: (...args: LogArgs): void => {
    if (isDev) console.warn(...args);
  },
  error: (...args: LogArgs): void => {
    if (isDev) console.error(...args);
  },
  debug: (...args: LogArgs): void => {
    if (isDev) console.debug(...args);
  },
};

export default logger;
