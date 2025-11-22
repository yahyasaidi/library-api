// app.js
const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

app.get('/', (req, res) => {
  res.json({ 
    message: '🚀 API Library fonctionne!',
    status: 'OK',
    timestamp: new Date().toISOString()
  });
});

app.get('/books', (req, res) => {
  res.json({
    message: '📚 Liste des livres',
    data: [
      { id: 1, title: 'Livre 1', author: 'Auteur 1' },
      { id: 2, title: 'Livre 2', author: 'Auteur 2' }
    ]
  });
});

app.listen(port, () => {
  console.log(`✅ Serveur démarré sur http://localhost:${port}`);
});