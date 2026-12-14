import { expect, test } from 'bun:test';

import { createSqlitePromiser } from '../src/sqlite-promiser';

test('esm export is the v2 function and must be called directly', async () => {
  let directCalls = 0;
  const factory = async () => {
    directCalls += 1;
    return async () => ({ result: { dbId: 'db' } });
  };

  const promiser = await createSqlitePromiser(factory, undefined);
  expect(directCalls).toBe(1);
  expect(typeof promiser).toBe('function');
});

test('object factory still uses the v2 method', async () => {
  let v2Calls = 0;
  const factory = {
    async v2() {
      v2Calls += 1;
      return async () => ({ result: {} });
    },
  };

  await createSqlitePromiser(factory);
  expect(v2Calls).toBe(1);
});

test('script factory with a v2 method uses that promise API', async () => {
  let v2Calls = 0;
  const factory = Object.assign(
    () => {
      throw new Error('v1 must not be used');
    },
    {
      async v2() {
        v2Calls += 1;
        return async () => ({ result: {} });
      },
    },
  );

  await createSqlitePromiser(factory);
  expect(v2Calls).toBe(1);
});

test('rejects a factory that cannot create a promiser', () => {
  expect(() => createSqlitePromiser({ v2: 'nope' })).toThrow('not callable');
});
