const express = require('express');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.static(path.join(__dirname, 'public')));

// API endpoint for Google Maps place data (to be populated with real data)
app.get('/api/school-info', (req, res) => {
  res.json({
    name: 'Doon Public School',
    location: 'Dilawarpur Mohammadi Kheri',
    description: 'School campus 3D recreation',
    note: 'Google Maps API quota exhausted - add real data here when available',
    buildings: [
      { id: 'main', name: 'Main Building', type: 'academic', floors: 3 },
      { id: 'science_lab', name: 'Science Lab', type: 'lab', floors: 1 },
      { id: 'computer_lab', name: 'Computer Lab', type: 'lab', floors: 1 },
      { id: 'library', name: 'Library', type: 'academic', floors: 2 },
      { id: 'ground', name: 'Playground', type: 'sports', floors: 0 },
      { id: 'auditorium', name: 'Auditorium', type: 'activity', floors: 1 }
    ]
  });
});

app.get('/api/school-photos', (req, res) => {
  res.json({
    photos: [],
    note: 'Add Google Maps photo references here when API quota is available'
  });
});

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Doon Public School 3D Game running at http://localhost:${PORT}`);
  console.log(`Open your browser and navigate to http://localhost:${PORT}`);
});