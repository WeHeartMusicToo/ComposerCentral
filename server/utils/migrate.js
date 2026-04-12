require('dotenv').config({ path: '../../.env' });
const fs = require('fs');
const path = require('path');
const { initDb, saveDb } = require('../db');

async function migrate() {
  try {
    await initDb();

    const migrationsDir = path.join(__dirname, '../../database/migrations');
    const files = fs.readdirSync(migrationsDir).sort();

    for (const file of files) {
      if (file.endsWith('.sql')) {
        console.log(`Running migration: ${file}`);
        const sql = fs.readFileSync(path.join(migrationsDir, file), 'utf-8');
        const { getDb } = require('../db');
        getDb().run(sql);
        console.log(`Completed: ${file}`);
      }
    }

    saveDb();
    console.log('All migrations completed successfully.');
  } catch (err) {
    console.error('Migration failed:', err);
    process.exit(1);
  }
}

migrate();
