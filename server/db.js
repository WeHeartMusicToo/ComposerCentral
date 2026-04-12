const initSqlJs = require('sql.js');
const fs = require('fs');
const path = require('path');

const DB_PATH = process.env.DATABASE_PATH || path.join(__dirname, '..', 'composercentral.db');

let db = null;

/**
 * Initialize SQLite database (must be called before first use)
 */
async function initDb() {
  const SQL = await initSqlJs();

  // Load existing database file if it exists
  if (fs.existsSync(DB_PATH)) {
    const buffer = fs.readFileSync(DB_PATH);
    db = new SQL.Database(buffer);
  } else {
    db = new SQL.Database();
  }

  // Enable foreign keys
  db.run('PRAGMA foreign_keys = ON');

  return db;
}

/**
 * Save database to disk
 */
function saveDb() {
  if (db) {
    const data = db.export();
    const buffer = Buffer.from(data);
    fs.writeFileSync(DB_PATH, buffer);
  }
}

// Auto-save every 30 seconds
setInterval(() => {
  if (db) saveDb();
}, 30000);

// Save on process exit
process.on('exit', saveDb);
process.on('SIGINT', () => { saveDb(); process.exit(); });
process.on('SIGTERM', () => { saveDb(); process.exit(); });

/**
 * pg-compatible query wrapper for sql.js
 * Translates $1, $2... placeholders to ?1, ?2 and returns { rows: [...] }
 */
function query(sql, params = []) {
  if (!db) throw new Error('Database not initialized. Call initDb() first.');

  // Convert $1, $2 to ?1, ?2 (sql.js indexed params)
  let convertedSql = sql;
  if (params.length > 0) {
    convertedSql = sql.replace(/\$(\d+)/g, '?$1');
  }

  // Remove PostgreSQL-specific syntax
  convertedSql = convertedSql
    .replace(/NULLS LAST/gi, '')
    .replace(/NULLS FIRST/gi, '')
    .replace(/::[\w]+/g, '');

  const trimmed = convertedSql.trim().toUpperCase();
  const isSelect = trimmed.startsWith('SELECT') || trimmed.startsWith('WITH');
  const isReturning = /RETURNING\s/i.test(convertedSql);
  const isInsert = trimmed.startsWith('INSERT');

  // Convert array params to JSON strings
  const convertedParams = params.map(p => {
    if (Array.isArray(p)) return JSON.stringify(p);
    if (p === undefined) return null;
    if (typeof p === 'boolean') return p ? 1 : 0;
    return p;
  });

  // Build param object: { '?1': val1, '?2': val2 }
  const paramObj = {};
  convertedParams.forEach((val, i) => {
    paramObj[`?${i + 1}`] = val;
  });

  try {
    if (isSelect) {
      const stmt = db.prepare(convertedSql);
      stmt.bind(convertedParams.length > 0 ? paramObj : undefined);
      const rows = [];
      while (stmt.step()) {
        rows.push(stmt.getAsObject());
      }
      stmt.free();
      return { rows };
    }

    if (isReturning) {
      const sqlWithoutReturning = convertedSql.replace(/\s+RETURNING\s+.+$/i, '');
      db.run(sqlWithoutReturning, convertedParams.length > 0 ? paramObj : undefined);

      if (isInsert) {
        const tableMatch = sqlWithoutReturning.match(/INSERT\s+(?:OR\s+\w+\s+)?INTO\s+(\w+)/i);
        if (tableMatch) {
          const lastId = db.exec('SELECT last_insert_rowid() as id')[0]?.values[0][0];
          if (lastId) {
            const stmt = db.prepare(`SELECT * FROM ${tableMatch[1]} WHERE rowid = ?1`);
            stmt.bind({ '?1': lastId });
            const rows = [];
            while (stmt.step()) rows.push(stmt.getAsObject());
            stmt.free();
            saveDb();
            return { rows };
          }
        }
      }

      saveDb();
      return { rows: [] };
    }

    // Non-select statements
    db.run(convertedSql, convertedParams.length > 0 ? paramObj : undefined);
    const changes = db.getRowsModified();
    saveDb();

    return {
      rows: [],
      rowCount: changes,
    };
  } catch (err) {
    err.message = `SQLite error: ${err.message}\nSQL: ${convertedSql}`;
    throw err;
  }
}

module.exports = { query, initDb, saveDb, getDb: () => db, DB_PATH };
