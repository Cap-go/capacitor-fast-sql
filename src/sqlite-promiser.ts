import type { Worker1Promiser } from '@sqlite.org/sqlite-wasm';

import type { SqliteWebWorker } from './definitions';

type PromiserConfig = {
  worker?: SqliteWebWorker;
};

/**
 * Start the SQLite Wasm worker promiser.
 *
 * `@sqlite.org/sqlite-wasm` ESM builds export `sqlite3Worker1Promiser.v2`
 * itself. Calling `.v2()` on that function throws
 * "v2 is not a function" (Refs #117). Older script builds, and the published
 * factory type, still expose `v2` as a method. Both shapes must work.
 */
export function createSqlitePromiser(factory: unknown, config?: PromiserConfig): Promise<Worker1Promiser> {
  if (typeof factory === 'function') {
    const v2 = (factory as { v2?: unknown }).v2;
    if (typeof v2 === 'function') {
      return Promise.resolve(v2(config));
    }
    return Promise.resolve(
      (factory as (options?: PromiserConfig) => Worker1Promiser | Promise<Worker1Promiser>)(config),
    );
  }

  if (factory && typeof factory === 'object') {
    const v2 = (factory as { v2?: unknown }).v2;
    if (typeof v2 === 'function') {
      return Promise.resolve(v2(config));
    }
  }

  throw new Error('SQLite Wasm worker promiser factory is not callable');
}
