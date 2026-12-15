# Capacitor SQLite Plugin: Fast SQL for iOS, Android and Web

<a id="capgocapacitor-fast-sql"></a>

Run SQLite fast in your Capacitor app: queries go through a local HTTP channel instead of the bridge, so large result sets and sync jobs stay quick. A practical replacement for IndexedDB, with optional encryption.

`@capgo/capacitor-fast-sql` is a Capacitor plugin for iOS, Android and Web, usable in Ionic and plain Capacitor apps. It runs native SQLite on iOS and Android and the official SQLite Wasm build on the web.

<a href="https://capgo.app/?ref=plugin_fast_sql"><img src="https://capgo.app/readme-banner.svg?repo=Cap-go/capacitor-fast-sql" alt="Capgo - Build Capacitor apps with AI, ship updates instantly" /></a>

<div align="center">
  <p><b>Capgo</b>: push fixes to your Capacitor users in minutes, build signed iOS and Android apps without a Mac, and roll back in one click.</p>
  <h2><a href="https://capgo.app/register/?ref=plugin_fast_sql">➡️ Get started for free</a></h2>
  <p>14-day free trial. No credit card required</p>
</div>

> 🤖 **Building with an AI coding agent?** Install [Capgo skills](https://capgo.app/skills/?ref=plugin_fast_sql) so Claude Code, Codex, Cursor, Copilot, or Gemini CLI know how to install and use `@capgo/capacitor-fast-sql` in your Capacitor app: `npx skills add Cap-go/capgo-skills`. Then ask your agent: *"Add @capgo/capacitor-fast-sql to my Capacitor app and wire it up."* [Agent setup guides](https://capgo.app/agents/?ref=plugin_fast_sql) · [Hosted MCP](https://capgo.app/docs/ai/mcp/?ref=plugin_fast_sql)

<p align="center">
  <img src="https://raw.githubusercontent.com/Cap-go/capacitor-fast-sql/main/assets/github-social-preview.png" alt="@capgo/capacitor-fast-sql for Capacitor apps" width="300" />
</p>

## Built and maintained with AI

We build, improve and fix our plugins with heavy use of AI, so issues usually get fixed in under a day and pull requests get feedback the same day. A human still reviews, tests and merges 50+ pull requests daily.

- Most plugin issues get a fix pull request the same day, often within a couple of hours, and are usually resolved in one to two days.
- Every pull request goes through our AI review system, usually within minutes.
- Our AI pre-checks tests, code review, conventions and security, then a human reviews, tests and merges.
- A human, Martin, reviews, tests and merges 50+ pull requests every day.
- In the last 90 days, 95% of plugin issues were resolved.

[Learn more about how we build with AI](https://capgo.app/docs/plugins/ai-engineering/)

## Key features

- **Fast path**: `connect()` opens the database and starts a local server, `getServerInfo()` returns its port and token for direct calls.
- **SQL**: `execute()` runs statements with parameters, plus batch operations.
- **Transactions**: `beginTransaction()`, `commitTransaction()` and `rollbackTransaction()`.
- **Encryption**: optional encrypted databases on iOS and Android via SQLCipher.
- **Web**: `configureWeb()` sets up the official SQLite Wasm module, with OPFS persistence when your server allows it.
- **Platforms**: iOS, Android and Web. Native SQLite on iOS and Android, SQLite Wasm on web.

<a id="why-fast-sql"></a>

## Why use Fast SQL for SQLite in Capacitor?

Traditional Capacitor plugins serialize data through the JavaScript bridge, which becomes inefficient with large datasets. Fast SQL solves this by establishing a local HTTP server for direct native communication, making it ideal for:

- **Local-first sync systems** (CRDTs, operational transforms)
- **IndexedDB replacement** on platforms with broken/limited implementations
- **Large dataset operations** requiring high throughput
- **Batch operations** with thousands of rows
- **Binary data storage** (BLOBs, files)

## Documentation

Read the full [Capacitor Fast SQL plugin documentation](https://capgo.app/docs/plugins/fast-sql/) on the Capgo docs, or start with the [Capacitor Fast SQL getting started guide](https://capgo.app/docs/plugins/fast-sql/getting-started/).

<a id="compatibility"></a>

## Capacitor version compatibility

| Plugin version | Capacitor compatibility | Maintained |
| -------------- | ----------------------- | ---------- |
| v9.\*.\* | v9.\*.\* | ✅ |
| v8.\*.\* | v8.\*.\* | On demand |
| v7.\*.\*       | v7.\*.\*                | On demand   |
| v6.\*.\*       | v6.\*.\*                | ❌          |
| v5.\*.\*       | v5.\*.\*                | ❌          |

> **Note:** The major version of this plugin follows the major version of Capacitor. Use the version that matches your Capacitor installation (e.g., plugin v9 for Capacitor 9). Only the latest major version is actively maintained.

Upgrading an existing app from v8? Read [Migrating from v8 to v9](#migrating-from-v8-to-v9) before you run the install command, because v9 needs Capacitor 9 installed in the same step.

<a id="install"></a>

## Install the Capacitor Fast SQL plugin

You can use our AI-Assisted Setup to install the plugin. Add the Capgo skills to your AI tool using the following command:

```bash
npx skills add https://github.com/cap-go/capacitor-skills --skill capacitor-plugins
```

Then use the following prompt:

```text
Use the `capacitor-plugins` skill from `cap-go/capacitor-skills` to install the `@capgo/capacitor-fast-sql` plugin in my project.
```

If you prefer Manual Setup, install the plugin by running the following commands and follow the platform-specific instructions below:

```bash
npm install @capgo/capacitor-fast-sql
npx cap sync
```

## Overview

This plugin provides direct native SQLite database access with a custom communication protocol inspired by [capacitor-blob-writer](https://github.com/diachedelic/capacitor-blob-writer). Instead of using Capacitor's standard bridge (which serializes data inefficiently), it establishes a local HTTP server for optimal performance with large datasets and sync operations.

### Key Features

- **Custom HTTP Protocol**: Bypasses Capacitor's bridge for up to 25x faster performance with large data
- **Direct Native SQLite**: Full SQL support with transactions, batch operations, and binary data
- **Sync-Friendly**: Designed for local sync systems (CRDTs, operational transforms, etc.)
- **IndexedDB Replacement**: Provides reliable alternative to broken/limited IndexedDB implementations
- **Cross-Platform**: iOS, Android, and Web (using [@sqlite.org/sqlite-wasm](https://github.com/sqlite/sqlite-wasm) with OPFS persistence)
- **Optional RAG VectorStore**: Persist many named vector stores for retrieval-augmented generation without adding a native dependency

## iOS Configuration

This plugin runs a local HTTP server on `localhost`. iOS App Transport Security (ATS) blocks cleartext HTTP by default, so you **must** allow local networking in your `Info.plist`:

```xml
<key>NSAppTransportSecurity</key>
<dict>
    <key>NSAllowsLocalNetworking</key>
    <true/>
</dict>
```

This only permits cleartext to loopback addresses (`localhost` / `127.0.0.1`), it does not weaken ATS for external connections.

## Android Configuration

This plugin runs a local HTTP server on `localhost` to bypass Capacitor's bridge for performance. Android 9+ blocks cleartext (non-HTTPS) traffic by default, so you **must** allow it for `localhost`.

**Option A, Scoped to localhost only (recommended):**

Create `android/app/src/main/res/xml/network_security_config.xml`:

```xml
<?xml version="1.0" encoding="utf-8"?>
<network-security-config>
    <domain-config cleartextTrafficPermitted="true">
        <domain includeSubdomains="false">localhost</domain>
        <domain includeSubdomains="false">127.0.0.1</domain>
    </domain-config>
</network-security-config>
```

Then reference it in your `AndroidManifest.xml`:

```xml
<application
    android:networkSecurityConfig="@xml/network_security_config">
    ...
</application>
```

**Option B, Allow all cleartext (simpler but less secure):**

```xml
<application
    android:usesCleartextTraffic="true">
    ...
</application>
```

<a id="encryption"></a>

## SQLite encryption with SQLCipher

### Android

Encryption uses [SQLCipher](https://www.zetetic.net/sqlcipher/) and is opt-in. Add the SQLCipher dependency to your **app-level** `build.gradle`:

```gradle
dependencies {
    implementation 'net.zetetic:sqlcipher-android:4.13.0'
}
```

Then connect with encryption enabled:

```typescript
const db = await FastSQL.connect({
  database: 'secure',
  encrypted: true,
  encryptionKey: 'my-secret-key',
});
```

If SQLCipher is not installed and `encrypted: true` is passed, the plugin returns a clear error message instead of crashing.

### iOS

SQLCipher is optional on iOS. The plugin builds without it; encryption calls will return `Encryption is not available in this build` unless SQLCipher is installed.

To enable encryption via CocoaPods, update your `ios/App/Podfile` after `capacitor install`/`cap sync` to use the SQLCipher subspec:

```ruby
pod 'CapgoCapacitorFastSql/SQLCipher', :path => '../../node_modules/@capgo/capacitor-fast-sql'
```

Then run `pod install` in the `ios/App` directory. If you skip this subspec, keep `encrypted: false`.

<a id="web-platform"></a>

## SQLite Wasm on the web

On the web, this plugin uses the official [@sqlite.org/sqlite-wasm](https://github.com/sqlite/sqlite-wasm) build with [OPFS](https://developer.mozilla.org/en-US/docs/Web/API/File_System_API/Origin_private_file_system) for persistence. SQLite reads and writes the database file directly, it is not loaded entirely into RAM or mirrored through IndexedDB.

For OPFS to work, your web server must send Cross-Origin Isolation headers:

```http
Cross-Origin-Opener-Policy: same-origin
Cross-Origin-Embedder-Policy: require-corp
```

With Vite:

```typescript
import { defineConfig } from 'vite';

export default defineConfig({
  server: {
    headers: {
      'Cross-Origin-Opener-Policy': 'same-origin',
      'Cross-Origin-Embedder-Policy': 'require-corp',
    },
  },
  optimizeDeps: {
    exclude: ['@sqlite.org/sqlite-wasm'],
  },
});
```

Optional web configuration (call before the first `connect()`):

```typescript
import { CapgoCapacitorFastSql, FastSQL } from '@capgo/capacitor-fast-sql';

await CapgoCapacitorFastSql.configureWeb({
  useOpfs: true,
});

const db = await FastSQL.connect({ database: 'myapp' });
```

`configureWeb()` is a no-op on iOS and Android, it is safe to call unconditionally.

> **Note:** Existing databases previously stored in IndexedDB by sql.js are not migrated automatically. Re-seed or import data after upgrading if needed.

## Usage

### Basic Example

```typescript
import { FastSQL } from '@capgo/capacitor-fast-sql';

// Connect to database
const db = await FastSQL.connect({ database: 'myapp' });

// Create table
await db.execute(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT UNIQUE
  )
`);

// Insert data
const result = await db.run(
  'INSERT INTO users (name, email) VALUES (?, ?)',
  ['John Doe', 'john@example.com']
);
console.log('Inserted row ID:', result.insertId);

// Query data
const users = await db.query('SELECT * FROM users WHERE name LIKE ?', ['John%']);
console.log('Users:', users);

// Close connection
await FastSQL.disconnect('myapp');
```

### Transaction Example

```typescript
const db = await FastSQL.connect({ database: 'myapp' });

try {
  await db.transaction(async (tx) => {
    await tx.run('INSERT INTO accounts (name, balance) VALUES (?, ?)', ['Alice', 1000]);
    await tx.run('INSERT INTO accounts (name, balance) VALUES (?, ?)', ['Bob', 500]);
    await tx.run('UPDATE accounts SET balance = balance - 100 WHERE name = ?', ['Alice']);
    await tx.run('UPDATE accounts SET balance = balance + 100 WHERE name = ?', ['Bob']);
  });
  console.log('Transaction successful!');
} catch (error) {
  console.error('Transaction failed:', error);
}
```

### Batch Operations

```typescript
const db = await FastSQL.connect({ database: 'myapp' });

const results = await db.executeBatch([
  { statement: 'INSERT INTO logs (message) VALUES (?)', params: ['Log 1'] },
  { statement: 'INSERT INTO logs (message) VALUES (?)', params: ['Log 2'] },
  { statement: 'INSERT INTO logs (message) VALUES (?)', params: ['Log 3'] },
]);
```

### Key-Value Storage (Mobile-focused)

```typescript
import { KeyValueStore } from '@capgo/capacitor-fast-sql';

const kv = await KeyValueStore.open({
  database: 'myapp',
  encrypted: true,
  encryptionKey: 'super-secret-key',
});

await kv.set('session', { token: 'abc123', expiresAt: 1710000000 });
const session = await kv.get('session');
await kv.remove('session');
```

### RAG Vector Stores (Optional)

`FastSQLVectorStore` provides a dependency-free VectorStore-compatible helper inspired by `@react-native-rag/op-sqlite`. It stores embeddings in SQLite as binary Float32 vectors and computes cosine similarity in TypeScript, so it works anywhere this plugin works.

Each store is namespaced by the `store` option, so one database can hold as many independent vector stores as you need:

```typescript
import { FastSQLVectorStore } from '@capgo/capacitor-fast-sql';

const docs = await FastSQLVectorStore.open({
  database: 'rag',
  store: 'docs',
  embeddings,
});

const tickets = await FastSQLVectorStore.open({
  database: 'rag',
  store: 'tickets',
  embeddings,
});

await docs.add({
  document: 'Capgo ships instant updates for Capacitor apps.',
  metadata: { source: 'docs' },
});

const results = await docs.query({
  queryText: 'How do instant updates work?',
  nResults: 3,
});

await docs.close();
await tickets.close();
```

You can also use precomputed embeddings without an embeddings provider:

```typescript
const store = await FastSQLVectorStore.open({
  database: 'rag',
  store: 'offline-embeddings',
  embeddingDimension: 384,
});

await store.add({
  id: 'intro',
  document: 'Local RAG entry',
  embedding: [0.12, 0.08, 0.31 /* ...384 values */],
});

const matches = await store.query({
  queryEmbedding: [0.11, 0.09, 0.29 /* ...384 values */],
  nResults: 5,
});
```

> Note: Web support is intended for minimal testing only. The primary focus is iOS/Android.

## Migrating from v8 to v9

v9 of `@capgo/capacitor-fast-sql` targets Capacitor 9. Update Capacitor and this plugin together, then sync the native projects:

```bash
npm install @capacitor/core@^9.0.0 @capacitor/cli@^9.0.0 @capacitor/ios@^9.0.0 @capacitor/android@^9.0.0 @capgo/capacitor-fast-sql@^9.0.0
npx cap sync
```

Capacitor 9 needs Node.js 24+, iOS 16+ (Xcode 27) and Android minSdk 26 / compileSdk 37. Follow the official [Capacitor 9 update guide](https://capacitorjs.com/docs/updating/9-0) for the app side changes.

No plugin API was removed: the JavaScript API of v9 is the same as v8.

<!-- capgo-related-plugins:start -->
## Related Capgo Plugins

### Looking for a smaller, single-purpose plugin?

If you only need one isolated capability from this plugin without the full feature set:

- [`@capgo/capacitor-data-storage-sqlite`](https://github.com/Cap-go/capacitor-data-storage-sqlite) ([docs](https://capgo.app/docs/plugins/data-storage-sqlite/)) — Focused alternative if you only need Persistent native SQLite-backed storage on iOS, Android, and Web. Simple zero-SQL key/value string store (`get`, `set`, `remove`, `keys`, `filtervalues`, JSON import/export) backed by SQLite.

<!-- capgo-related-plugins:end -->

<a id="api"></a>

## Capacitor Fast SQL plugin API

<docgen-index>

* [`connect(...)`](#connect)
* [`disconnect(...)`](#disconnect)
* [`getServerInfo(...)`](#getserverinfo)
* [`execute(...)`](#execute)
* [`beginTransaction(...)`](#begintransaction)
* [`commitTransaction(...)`](#committransaction)
* [`rollbackTransaction(...)`](#rollbacktransaction)
* [`getPluginVersion()`](#getpluginversion)
* [`configureWeb(...)`](#configureweb)
* [Interfaces](#interfaces)
* [Type Aliases](#type-aliases)
* [Enums](#enums)

</docgen-index>

<docgen-api>
<!--Update the source file JSDoc comments and rerun docgen to update the docs below-->

Fast SQL Plugin for high-performance SQLite database access.

This plugin uses a custom HTTP-based protocol for efficient data transfer,
bypassing Capacitor's standard bridge for better performance with sync operations.

### connect(...)

```typescript
connect(options: SQLConnectionOptions) => Promise<{ port: number; token: string; database: string; persistent?: boolean; binaryProtocolVersion?: number; }>
```

Initialize the database connection and start the HTTP server.

| Param         | Type                                                                  | Description          |
| ------------- | --------------------------------------------------------------------- | -------------------- |
| **`options`** | <code><a href="#sqlconnectionoptions">SQLConnectionOptions</a></code> | - Connection options |

**Returns:** <code>Promise&lt;{ port: number; token: string; database: string; persistent?: boolean; binaryProtocolVersion?: number; }&gt;</code>

**Since:** 0.0.1

--------------------


### disconnect(...)

```typescript
disconnect(options: { database: string; }) => Promise<void>
```

Close database connection and stop the HTTP server.

| Param         | Type                               | Description              |
| ------------- | ---------------------------------- | ------------------------ |
| **`options`** | <code>{ database: string; }</code> | - Database name to close |

**Since:** 0.0.1

--------------------


### getServerInfo(...)

```typescript
getServerInfo(options: { database: string; }) => Promise<{ port: number; token: string; persistent?: boolean; binaryProtocolVersion?: number; }>
```

Get the HTTP server port and token for direct communication.

| Param         | Type                               | Description     |
| ------------- | ---------------------------------- | --------------- |
| **`options`** | <code>{ database: string; }</code> | - Database name |

**Returns:** <code>Promise&lt;{ port: number; token: string; persistent?: boolean; binaryProtocolVersion?: number; }&gt;</code>

**Since:** 0.0.1

--------------------


### execute(...)

```typescript
execute(options: { database: string; statement: string; params?: SQLValue[]; }) => Promise<SQLResult>
```

Execute a SQL query via Capacitor bridge (for simple queries).
For better performance with large datasets, use the HTTP protocol directly via SQLConnection class.

| Param         | Type                                                                       | Description        |
| ------------- | -------------------------------------------------------------------------- | ------------------ |
| **`options`** | <code>{ database: string; statement: string; params?: SQLValue[]; }</code> | - Query parameters |

**Returns:** <code>Promise&lt;<a href="#sqlresult">SQLResult</a>&gt;</code>

**Since:** 0.0.1

--------------------


### beginTransaction(...)

```typescript
beginTransaction(options: { database: string; isolationLevel?: IsolationLevel; }) => Promise<void>
```

Begin a database transaction.

| Param         | Type                                                                                              | Description           |
| ------------- | ------------------------------------------------------------------------------------------------- | --------------------- |
| **`options`** | <code>{ database: string; isolationLevel?: <a href="#isolationlevel">IsolationLevel</a>; }</code> | - Transaction options |

**Since:** 0.0.1

--------------------


### commitTransaction(...)

```typescript
commitTransaction(options: { database: string; }) => Promise<void>
```

Commit the current transaction.

| Param         | Type                               | Description     |
| ------------- | ---------------------------------- | --------------- |
| **`options`** | <code>{ database: string; }</code> | - Database name |

**Since:** 0.0.1

--------------------


### rollbackTransaction(...)

```typescript
rollbackTransaction(options: { database: string; }) => Promise<void>
```

Rollback the current transaction.

| Param         | Type                               | Description     |
| ------------- | ---------------------------------- | --------------- |
| **`options`** | <code>{ database: string; }</code> | - Database name |

**Since:** 0.0.1

--------------------


### getPluginVersion()

```typescript
getPluginVersion() => Promise<{ version: string; binaryProtocolVersion?: number; }>
```

Get the native Capacitor plugin version.

**Returns:** <code>Promise&lt;{ version: string; binaryProtocolVersion?: number; }&gt;</code>

**Since:** 0.0.1

--------------------


### configureWeb(...)

```typescript
configureWeb(config: WebConfig) => Promise<void>
```

Configure web-specific options for the official SQLite Wasm module.

Call this **before** the first `connect()` call if you need to disable OPFS
or supply a custom Worker. This method is a no-op on iOS and Android.

| Param        | Type                                            | Description                 |
| ------------ | ----------------------------------------------- | --------------------------- |
| **`config`** | <code><a href="#webconfig">WebConfig</a></code> | - Web configuration options |

**Since:** 0.0.1

--------------------


### Interfaces


#### SQLConnectionOptions

Database connection options

| Prop                     | Type                                                              | Description                                                                                                                                                                                                                                                                                                                                                  | Default                  | Since  |
| ------------------------ | ----------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------ | ------ |
| **`transport`**          | <code><a href="#nativesqltransport">NativeSQLTransport</a></code> | Native HTTP data encoding. Binary v1 sends BLOBs as raw bytes without base64. Opt-in on iOS/Android only; requires a native plugin advertising binary v1. JSON remains the default. Binary is experimental; reconsider the default only in a future major after device performance and conformance testing. No failed write is retried on another transport. | <code>'http-json'</code> |        |
| **`database`**           | <code>string</code>                                               | Database name (file will be created in app data directory)                                                                                                                                                                                                                                                                                                   |                          |        |
| **`encrypted`**          | <code>boolean</code>                                              | Enable encryption (iOS/Android only)                                                                                                                                                                                                                                                                                                                         |                          |        |
| **`encryptionKey`**      | <code>string</code>                                               | Encryption key (required if encrypted is true)                                                                                                                                                                                                                                                                                                               |                          |        |
| **`readOnly`**           | <code>boolean</code>                                              | Open an existing native database read-only. Writes and missing-file opens fail. WAL mode changes are skipped for read-only connections. The web Worker transport rejects this option instead of silently opening writable.                                                                                                                                   |                          |        |
| **`walMode`**            | <code>boolean</code>                                              | Enable WAL (Write-Ahead Logging) journal mode for better concurrency and performance. Executes `PRAGMA journal_mode = WAL` immediately after opening the database.                                                                                                                                                                                           |                          | 8.0.49 |
| **`performancePresets`** | <code>boolean</code>                                              | Apply recommended SQLite performance PRAGMAs after opening the database: `synchronous = NORMAL`, `busy_timeout = 5000`, `cache_size = -2000`, and `foreign_keys = ON`.                                                                                                                                                                                       |                          | 8.0.49 |


#### SQLResult

Result of a SQL query execution

| Prop               | Type                  | Description                                                             |
| ------------------ | --------------------- | ----------------------------------------------------------------------- |
| **`rows`**         | <code>SQLRow[]</code> | Rows returned by the query (for SELECT statements)                      |
| **`rowsAffected`** | <code>number</code>   | Number of rows affected by the query (for INSERT/UPDATE/DELETE)         |
| **`insertId`**     | <code>number</code>   | ID of the last inserted row (for INSERT statements with auto-increment) |


#### SQLRow

SQL row result - values indexed by column name


#### Uint8Array

A typed array of 8-bit unsigned integer values. The contents are initialized to 0. If the
requested number of bytes could not be allocated an exception is raised.

| Prop                    | Type                                                        | Description                                                                  |
| ----------------------- | ----------------------------------------------------------- | ---------------------------------------------------------------------------- |
| **`BYTES_PER_ELEMENT`** | <code>number</code>                                         | The size in bytes of each element in the array.                              |
| **`buffer`**            | <code><a href="#arraybufferlike">ArrayBufferLike</a></code> | The <a href="#arraybuffer">ArrayBuffer</a> instance referenced by the array. |
| **`byteLength`**        | <code>number</code>                                         | The length in bytes of the array.                                            |
| **`byteOffset`**        | <code>number</code>                                         | The offset in bytes of the array.                                            |
| **`length`**            | <code>number</code>                                         | The length of the array.                                                     |

| Method             | Signature                                                                                                                                                                      | Description                                                                                                                                                                                                                                 |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **copyWithin**     | (target: number, start: number, end?: number \| undefined) =&gt; this                                                                                                          | Returns the this object after copying a section of the array identified by start and end to the same array starting at position target                                                                                                      |
| **every**          | (predicate: (value: number, index: number, array: <a href="#uint8array">Uint8Array</a>) =&gt; unknown, thisArg?: any) =&gt; boolean                                            | Determines whether all the members of an array satisfy the specified test.                                                                                                                                                                  |
| **fill**           | (value: number, start?: number \| undefined, end?: number \| undefined) =&gt; this                                                                                             | Returns the this object after filling the section identified by start and end with value                                                                                                                                                    |
| **filter**         | (predicate: (value: number, index: number, array: <a href="#uint8array">Uint8Array</a>) =&gt; any, thisArg?: any) =&gt; <a href="#uint8array">Uint8Array</a>                   | Returns the elements of an array that meet the condition specified in a callback function.                                                                                                                                                  |
| **find**           | (predicate: (value: number, index: number, obj: <a href="#uint8array">Uint8Array</a>) =&gt; boolean, thisArg?: any) =&gt; number \| undefined                                  | Returns the value of the first element in the array where predicate is true, and undefined otherwise.                                                                                                                                       |
| **findIndex**      | (predicate: (value: number, index: number, obj: <a href="#uint8array">Uint8Array</a>) =&gt; boolean, thisArg?: any) =&gt; number                                               | Returns the index of the first element in the array where predicate is true, and -1 otherwise.                                                                                                                                              |
| **forEach**        | (callbackfn: (value: number, index: number, array: <a href="#uint8array">Uint8Array</a>) =&gt; void, thisArg?: any) =&gt; void                                                 | Performs the specified action for each element in an array.                                                                                                                                                                                 |
| **indexOf**        | (searchElement: number, fromIndex?: number \| undefined) =&gt; number                                                                                                          | Returns the index of the first occurrence of a value in an array.                                                                                                                                                                           |
| **join**           | (separator?: string \| undefined) =&gt; string                                                                                                                                 | Adds all the elements of an array separated by the specified separator string.                                                                                                                                                              |
| **lastIndexOf**    | (searchElement: number, fromIndex?: number \| undefined) =&gt; number                                                                                                          | Returns the index of the last occurrence of a value in an array.                                                                                                                                                                            |
| **map**            | (callbackfn: (value: number, index: number, array: <a href="#uint8array">Uint8Array</a>) =&gt; number, thisArg?: any) =&gt; <a href="#uint8array">Uint8Array</a>               | Calls a defined callback function on each element of an array, and returns an array that contains the results.                                                                                                                              |
| **reduce**         | (callbackfn: (previousValue: number, currentValue: number, currentIndex: number, array: <a href="#uint8array">Uint8Array</a>) =&gt; number) =&gt; number                       | Calls the specified callback function for all the elements in an array. The return value of the callback function is the accumulated result, and is provided as an argument in the next call to the callback function.                      |
| **reduce**         | (callbackfn: (previousValue: number, currentValue: number, currentIndex: number, array: <a href="#uint8array">Uint8Array</a>) =&gt; number, initialValue: number) =&gt; number |                                                                                                                                                                                                                                             |
| **reduce**         | &lt;U&gt;(callbackfn: (previousValue: U, currentValue: number, currentIndex: number, array: <a href="#uint8array">Uint8Array</a>) =&gt; U, initialValue: U) =&gt; U            | Calls the specified callback function for all the elements in an array. The return value of the callback function is the accumulated result, and is provided as an argument in the next call to the callback function.                      |
| **reduceRight**    | (callbackfn: (previousValue: number, currentValue: number, currentIndex: number, array: <a href="#uint8array">Uint8Array</a>) =&gt; number) =&gt; number                       | Calls the specified callback function for all the elements in an array, in descending order. The return value of the callback function is the accumulated result, and is provided as an argument in the next call to the callback function. |
| **reduceRight**    | (callbackfn: (previousValue: number, currentValue: number, currentIndex: number, array: <a href="#uint8array">Uint8Array</a>) =&gt; number, initialValue: number) =&gt; number |                                                                                                                                                                                                                                             |
| **reduceRight**    | &lt;U&gt;(callbackfn: (previousValue: U, currentValue: number, currentIndex: number, array: <a href="#uint8array">Uint8Array</a>) =&gt; U, initialValue: U) =&gt; U            | Calls the specified callback function for all the elements in an array, in descending order. The return value of the callback function is the accumulated result, and is provided as an argument in the next call to the callback function. |
| **reverse**        | () =&gt; <a href="#uint8array">Uint8Array</a>                                                                                                                                  | Reverses the elements in an Array.                                                                                                                                                                                                          |
| **set**            | (array: <a href="#arraylike">ArrayLike</a>&lt;number&gt;, offset?: number \| undefined) =&gt; void                                                                             | Sets a value or an array of values.                                                                                                                                                                                                         |
| **slice**          | (start?: number \| undefined, end?: number \| undefined) =&gt; <a href="#uint8array">Uint8Array</a>                                                                            | Returns a section of an array.                                                                                                                                                                                                              |
| **some**           | (predicate: (value: number, index: number, array: <a href="#uint8array">Uint8Array</a>) =&gt; unknown, thisArg?: any) =&gt; boolean                                            | Determines whether the specified callback function returns true for any element of an array.                                                                                                                                                |
| **sort**           | (compareFn?: ((a: number, b: number) =&gt; number) \| undefined) =&gt; this                                                                                                    | Sorts an array.                                                                                                                                                                                                                             |
| **subarray**       | (begin?: number \| undefined, end?: number \| undefined) =&gt; <a href="#uint8array">Uint8Array</a>                                                                            | Gets a new <a href="#uint8array">Uint8Array</a> view of the <a href="#arraybuffer">ArrayBuffer</a> store for this array, referencing the elements at begin, inclusive, up to end, exclusive.                                                |
| **toLocaleString** | () =&gt; string                                                                                                                                                                | Converts a number to a string by using the current locale.                                                                                                                                                                                  |
| **toString**       | () =&gt; string                                                                                                                                                                | Returns a string representation of an array.                                                                                                                                                                                                |
| **valueOf**        | () =&gt; <a href="#uint8array">Uint8Array</a>                                                                                                                                  | Returns the primitive value of the specified object.                                                                                                                                                                                        |


#### ArrayLike

| Prop         | Type                |
| ------------ | ------------------- |
| **`length`** | <code>number</code> |


#### ArrayBufferTypes

Allowed <a href="#arraybuffer">ArrayBuffer</a> types for the buffer of an ArrayBufferView and related Typed Arrays.

| Prop              | Type                                                |
| ----------------- | --------------------------------------------------- |
| **`ArrayBuffer`** | <code><a href="#arraybuffer">ArrayBuffer</a></code> |


#### ArrayBuffer

Represents a raw buffer of binary data, which is used to store data for the
different typed arrays. ArrayBuffers cannot be read from or written to directly,
but can be passed to a typed array or DataView Object to interpret the raw
buffer as needed.

| Prop             | Type                | Description                                                                     |
| ---------------- | ------------------- | ------------------------------------------------------------------------------- |
| **`byteLength`** | <code>number</code> | Read-only. The length of the <a href="#arraybuffer">ArrayBuffer</a> (in bytes). |

| Method    | Signature                                                                               | Description                                                     |
| --------- | --------------------------------------------------------------------------------------- | --------------------------------------------------------------- |
| **slice** | (begin: number, end?: number \| undefined) =&gt; <a href="#arraybuffer">ArrayBuffer</a> | Returns a section of an <a href="#arraybuffer">ArrayBuffer</a>. |


#### WebConfig

Web platform configuration for the official SQLite Wasm module.
Use with `configureWeb()` before the first `connect()`.

OPFS persistence requires Cross-Origin Isolation headers on your web server:
`Cross-Origin-Opener-Policy: same-origin` and
`Cross-Origin-Embedder-Policy: require-corp`.

| Prop                     | Type                                                        | Description                                                                                                                                                                                                                          | Default            |
| ------------------------ | ----------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------ |
| **`useOpfs`**            | <code>boolean</code>                                        | Prefer OPFS persistence via a Web Worker (default: `true`). When OPFS is unavailable, the plugin falls back to a non-persistent database and logs a warning.                                                                         | <code>true</code>  |
| **`requirePersistence`** | <code>boolean</code>                                        | Reject web connections unless the Worker confirms persistent storage. Defaults to false for compatibility. Consider requiring persistence by default in the next Capacitor major, rather than changing fallback behavior in a minor. | <code>false</code> |
| **`worker`**             | <code><a href="#sqlitewebworker">SqliteWebWorker</a></code> | Custom Worker instance or factory for SQLite Wasm. Advanced: override the default worker from `@sqlite.org/sqlite-wasm`.                                                                                                             |                    |


### Type Aliases


#### NativeSQLTransport

Native HTTP data encoding. JSON remains the compatibility default.

<code>'http-json' | 'http-binary'</code>


#### SQLValue

SQL value types supported by the plugin

<code>string | number | boolean | null | <a href="#uint8array">Uint8Array</a></code>


#### ArrayBufferLike

<code>ArrayBufferTypes[keyof ArrayBufferTypes]</code>


#### SqliteWebWorker

Browser Worker instance or a factory that returns one.
Used to override the default SQLite Wasm worker.

<code>Worker | (() =&gt; Worker)</code>


### Enums


#### IsolationLevel

| Members               | Value                           |
| --------------------- | ------------------------------- |
| **`ReadUncommitted`** | <code>'READ UNCOMMITTED'</code> |
| **`ReadCommitted`**   | <code>'READ COMMITTED'</code>   |
| **`RepeatableRead`**  | <code>'REPEATABLE READ'</code>  |
| **`Serializable`**    | <code>'SERIALIZABLE'</code>     |

</docgen-api>
