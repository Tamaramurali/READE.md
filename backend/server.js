
// backend/server.js
console.log('Server script starting...');

const express = require('express');
console.log('Express imported.');

const path = require('path');
console.log('Path imported.');

const { db, initDb } = require('./database');
console.log('Database components imported.');

const { runFullCalculation } = require('./calcEngine');
console.log('Calculation engine imported.');

const app = express();
const port = 3001;
console.log('Express app configured.');

console.log('Initializing database...');
initDb();
console.log('Database initialization called.');

app.use(express.json());
console.log('JSON middleware enabled.');

app.use(express.static(path.join(__dirname, '..', 'frontend', 'build')));
console.log('Static file serving enabled.');


// --- API Endpoints ---
console.log('Setting up API endpoints...');

// POST /api/projects - Create a new project
app.post('/api/projects', (req, res) => {
  console.log('POST /api/projects called.');
  const { name, location, target_tph, plant_type } = req.body;
  const sql = `INSERT INTO Project (name, location, target_tph, plant_type) VALUES (?, ?, ?, ?)`;
  db.run(sql, [name, JSON.stringify(location), target_tph, plant_type], function(err) {
    if (err) {
      console.error('Error creating project:', err);
      return res.status(400).json({ error: err.message });
    }
    console.log('Project created with ID:', this.lastID);
    res.status(201).json({ id: this.lastID });
  });
});

// POST /api/projects/:id/ore - Add ore characterization
app.post('/api/projects/:id/ore', (req, res) => {
  console.log(`POST /api/projects/${req.params.id}/ore called.`);
  const { mineral_breakdown, head_grade, Wi, Ai } = req.body;
  const sql = `INSERT INTO OreProfile (project_id, mineral_breakdown, head_grade, Wi, Ai) VALUES (?, ?, ?, ?, ?)`;
  db.run(sql, [req.params.id, JSON.stringify(mineral_breakdown), head_grade, Wi, Ai], (err) => {
     if (err) {
        console.error('Error adding ore profile:', err);
        return res.status(400).json({ error: err.message });
     }
     console.log('Ore profile added for project:', req.params.id);
     res.status(201).send();
  });
});

// POST /api/projects/:id/run - Run the design engine (simulated job)
app.post('/api/projects/:id/run', (req, res) => {
  const projectId = req.params.id;
  console.log(`Starting calculation job for project ${projectId}...`);

  // Simulate async job
  setTimeout(() => {
    console.log(`Job for project ${projectId} complete.`);
    // Store results in DB...
  }, 5000);

  res.status(202).json({ jobId: `job-${projectId}-${Date.now()}` });
});

// GET /api/projects/:id/results - Fetch results
app.get('/api/projects/:id/results', (req, res) => {
    console.log(`GET /api/projects/${req.params.id}/results called.`);
    // Fetch and combine project data to run calculations
    const sql = `SELECT * FROM Project p JOIN OreProfile o ON p.id = o.project_id WHERE p.id = ?`;
    db.get(sql, [req.params.id], (err, row) => {
        if(err || !row) {
          console.error('Error fetching results:', err);
          return res.status(404).send('Project not found');
        }

        // Run calculation engine
        const inputs = {
            tph: row.target_tph,
            Wi: row.Wi,
            Ai: row.Ai,
            // ... more inputs
        };
        const results = runFullCalculation(inputs);
        console.log('Results calculated for project:', req.params.id);
        res.json(results);
    });
});
console.log('API endpoints set up.');

console.log('Starting server...');
app.listen(port, () => {
  console.log(`Backend server listening on port ${port}`);
});
