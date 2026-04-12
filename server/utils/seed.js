require('dotenv').config({ path: '../../.env' });
const { initDb, query, saveDb } = require('../db');

async function seed() {
  try {
    await initDb();
    console.log('Seeding database...');

    const servers = [
      ['Music Production', 'https://discord.com/invite/musicproduction', 60000, '["production","collaboration","feedback"]', 'Large music production community with channels for composition, feedback, and collaboration.'],
      ['The Composers Network', 'https://discord.com/invite/EUxHYYh', 3300, '["composition","classical","feedback"]', 'Dedicated composition community for classical and contemporary composers.'],
      ['ArtsCoLab', 'https://discord.gg/artscolab', 800, '["composition","collaboration","emerging"]', 'Community for emerging musicians and composers with leveling system.'],
      ['Academic Music', 'https://discord.gg/academicmusic', 1500, '["classical","theory","composition","performance"]', 'Classical music study, composition discussion, and performance networking.'],
    ];

    for (const s of servers) {
      query(
        `INSERT OR IGNORE INTO discord_servers (server_name, invite_link, member_count_estimate, focus_areas, description, is_verified)
         VALUES ($1, $2, $3, $4, $5, 1)`,
        s
      );
    }

    saveDb();
    console.log('Seeding completed successfully.');
  } catch (err) {
    console.error('Seeding failed:', err);
    process.exit(1);
  }
}

seed();
