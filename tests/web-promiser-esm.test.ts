import { expect, mock, test } from 'bun:test';

let directCalls = 0;
mock.module('@sqlite.org/sqlite-wasm', () => ({
  sqlite3Worker1Promiser(config?: { worker?: unknown }) {
    directCalls += 1;
    expect(config).toBeUndefined();
    return async (message: unknown) => {
      if (message === 'open') return { result: { dbId: 'db', persistent: false } };
      return { result: {} };
    };
  },
}));

const { CapgoCapacitorFastSqlWeb } = await import('../src/web');

test('web connect calls the esm promiser function, not .v2()', async () => {
  directCalls = 0;
  const plugin = new CapgoCapacitorFastSqlWeb();
  await plugin.configureWeb({ useOpfs: false });
  const opened = await plugin.connect({ database: 'esm' });
  expect(directCalls).toBe(1);
  expect(opened.database).toBe('esm');
  await plugin.disconnect({ database: 'esm' });
});
