import React, { createContext, useContext, useMemo } from 'react';
import {
  openDatabaseSync,
  type SQLiteDatabase,
  type SQLiteBindParams,
} from 'expo-sqlite';
import {
  type DatabaseAdapter,
  runModuleMigrations,
} from '../../../../../packages/db/src';
import { RSVP_MODULE } from '../../../../../modules/rsvp/src';

const DatabaseContext = createContext<DatabaseAdapter | null>(null);

function createExpoAdapter(db: SQLiteDatabase): DatabaseAdapter {
  return {
    execute(sql: string, params?: unknown[]): void {
      db.runSync(sql, (params ?? []) as SQLiteBindParams);
    },
    query<T = Record<string, unknown>>(sql: string, params?: unknown[]): T[] {
      return db.getAllSync(sql, (params ?? []) as SQLiteBindParams) as T[];
    },
    transaction(fn: () => void): void {
      db.withTransactionSync(fn);
    },
  };
}

function createRsvpAdapter(): DatabaseAdapter {
  const db = openDatabaseSync('myrsvp.db');
  const adapter = createExpoAdapter(db);

  if (RSVP_MODULE.migrations) {
    runModuleMigrations(adapter, 'rsvp', RSVP_MODULE.migrations);
  }

  return adapter;
}

export function useDatabase(): DatabaseAdapter {
  const adapter = useContext(DatabaseContext);
  if (!adapter) {
    throw new Error('useDatabase must be used inside DatabaseProvider');
  }
  return adapter;
}

export function DatabaseProvider({ children }: { children: React.ReactNode }) {
  const adapter = useMemo(() => createRsvpAdapter(), []);
  return <DatabaseContext.Provider value={adapter}>{children}</DatabaseContext.Provider>;
}
