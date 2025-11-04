const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

// Serve frontend static files if any (for local combined runs)
app.use(express.static(path.join(__dirname, '..', 'frontend')));

const dataPath = path.join(__dirname, 'mock_data_real', 'data_real.json');
let data = null;
if (fs.existsSync(dataPath)) {
  data = require(dataPath);
} else {
  // fallback sample
  data = require('./mock_data/data.json');
}

app.get('/api/competicao', (req, res) => res.json(data.competicao));
app.get('/api/equipas', (req, res) => res.json(data.equipas));
app.get('/api/jogos', (req, res) => res.json(data.jogos));
app.get('/api/classificacao', (req, res) => res.json(data.classificacao));
app.get('/api/jogadores', (req, res) => res.json(data.jogadores));
app.get('/api/jogo/:matchId', (req, res) => {
  const m = data.jogos.find(x=> x.matchId===req.params.matchId);
  if (m) res.json(m); else res.status(404).json({error:'not found'});
});

const port = process.env.PORT || 3001;
app.listen(port, ()=> console.log('Backend running on port', port));
