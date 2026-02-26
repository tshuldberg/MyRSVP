import Database from 'better-sqlite3';
import fs from 'node:fs';
import path from 'node:path';
import type { DatabaseAdapter } from '../../../../../packages/db/src';
import {
  initializeHubDatabase,
  runModuleMigrations,
  getHubMode,
  setHubMode,
} from '../../../../../packages/db/src';
import { RSVP_MODULE } from '../../../../../modules/rsvp/src';

let adapter: DatabaseAdapter | null = null;

export function getAdapter(): DatabaseAdapter {
  if (adapter) return adapter;

  const configuredPath = process.env.MYLIFE_DB_PATH?.trim();
  const dbPath = configuredPath
    ? path.isAbsolute(configuredPath)
      ? configuredPath
      : path.join(process.cwd(), configuredPath)
    : path.join(process.cwd(), 'myrsvp.db');

  if (dbPath !== ':memory:') {
    fs.mkdirSync(path.dirname(dbPath), { recursive: true });
  }

  const db = new Database(dbPath);
  db.pragma('journal_mode = WAL');
  db.pragma('foreign_keys = ON');

  adapter = {
    execute(sql: string, params?: unknown[]): void {
      db.prepare(sql).run(...(params ?? []));
    },
    query<T = Record<string, unknown>>(sql: string, params?: unknown[]): T[] {
      return db.prepare(sql).all(...(params ?? [])) as T[];
    },
    transaction(fn: () => void): void {
      db.transaction(fn)();
    },
  };

  initializeHubDatabase(adapter);
  if (!getHubMode(adapter)) {
    setHubMode(adapter, 'local_only');
  }

  return adapter;
}

export function ensureModuleMigrations(moduleId: string): void {
  if (moduleId !== 'rsvp') {
    return;
  }

  const db = getAdapter();
  if (RSVP_MODULE.migrations) {
    runModuleMigrations(db, 'rsvp', RSVP_MODULE.migrations);
  }
}
