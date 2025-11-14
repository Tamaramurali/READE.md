
// backend/database.js
console.log('Database script starting...');
const sqlite3 = require('sqlite3');
console.log('SQLite3 imported.');

const CREATE_TABLE_PROJECTS = `
  CREATE TABLE IF NOT EXISTS Project (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    location TEXT, -- GeoJSON polygon
    target_tph REAL NOT NULL,
    plant_type TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`;

const CREATE_TABLE_ORE_PROFILE = `
  CREATE TABLE IF NOT EXISTS OreProfile (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    project_id INTEGER,
    mineral_breakdown TEXT, -- JSON array: [{mineral, wt%}]
    head_grade REAL,
    Wi REAL, -- Bond Work Index
    Ai REAL, -- Abrasion Index
    FOREIGN KEY(project_id) REFERENCES Project(id)
  );
`;

console.log('Creating database connection...');
const db = new sqlite3.Database('./mineral_projects.db', (err) => {
  if (err) {
    console.error('Error opening database:', err.message);
  } else {
    console.log('Database connection opened.');
  }
});


const initDb = () => {
  console.log('Initializing database tables...');
  db.serialize(() => {
    db.run(CREATE_TABLE_PROJECTS, (err) => {
      if (err) {
        console.error('Error creating Project table:', err);
      } else {
        console.log('Project table created or already exists.');
      }
    });
    db.run(CREATE_TABLE_ORE_PROFILE, (err) => {
      if (err) {
        console.error('Error creating OreProfile table:', err);
      } else {
        console.log('OreProfile table created or already exists.');
      }
    });
    // ... other tables
  });
  console.log('Database table initialization complete.');
};

module.exports = { db, initDb };
