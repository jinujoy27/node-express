const express = require('express');
const app = express();

app.use(express.json()); // allow JSON data

let notes = []; // temporary memory

// Home route
app.get('/', (req, res) => {
  res.send('Notes API is running');
});

// Add note
app.post('/notes', (req, res) => {
  const note = req.body;
  notes.push(note);
  res.json({ message: 'Note added', notes });
});

// Get all notes
app.get('/notes', (req, res) => {
  res.json(notes);
});

// Delete all notes
app.delete('/notes', (req, res) => {
  notes = [];
  res.json({ message: 'All notes deleted' });
});

app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});
