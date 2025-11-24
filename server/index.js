const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { pool, checkConnection } = require('./db');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Ensure uploads directory exists
const uploadDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
}

// Configure Multer for file upload
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ storage: storage });

// API Endpoints

// Get all activities
app.get('/api/activities', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM activities ORDER BY created_at DESC');

    // Map database columns to frontend model
    const activities = rows.map(row => ({
      id: row.activity_id.toString(),
      title: row.title,
      description: row.description,
      category: row.category || 'อื่นๆ', // Fallback if category is missing or null
      ownerName: row.contact_name,
      location: row.location,
      imageUrl: row.image_url ? `http://localhost:${PORT}${row.image_url}` : '',
      contactInfo: row.contact_phone,
      createdAt: new Date(row.created_at).getTime()
    }));

    res.json(activities);
  } catch (error) {
    console.error('Error fetching activities:', error);
    res.status(500).json({ error: 'Failed to fetch activities' });
  }
});

// Create new activity
app.post('/api/activities', upload.single('image'), async (req, res) => {
  try {
    const { title, description, category, ownerName, location, contactInfo } = req.body;
    const imageUrl = req.file ? `/uploads/${req.file.filename}` : '';

    // Check if category column exists, if not, we might need to handle it or advise user.
    // Assuming user will run the migration we provide.

    const query = `
      INSERT INTO activities
      (title, description, category, location, image_url, contact_name, contact_phone, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, NOW(), NOW())
    `;

    const [result] = await pool.query(query, [
      title,
      description,
      category,
      location,
      imageUrl,
      ownerName,
      contactInfo
    ]);

    res.status(201).json({
      message: 'Activity created successfully',
      id: result.insertId,
      imageUrl: imageUrl ? `http://localhost:${PORT}${imageUrl}` : ''
    });
  } catch (error) {
    console.error('Error creating activity:', error);
    res.status(500).json({ error: 'Failed to create activity' });
  }
});

// Get all artisans (technicians)
app.get('/api/artisans', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM artisans ORDER BY created_at DESC');

    const artisans = rows.map(row => ({
      id: row.artisan_id.toString(),
      name: row.name,
      expertise: row.skill,
      description: row.description,
      location: row.address,
      contactInfo: row.phone,
      priceDescription: row.price_description || 'สอบถามราคา', // Fallback
      imageUrl: row.image_url ? `http://localhost:${PORT}${row.image_url}` : '',
      isVerified: row.is_available === 1 // Assuming 1 is true
    }));

    res.json(artisans);
  } catch (error) {
    console.error('Error fetching artisans:', error);
    res.status(500).json({ error: 'Failed to fetch artisans' });
  }
});

// Create new artisan
app.post('/api/artisans', upload.single('image'), async (req, res) => {
  try {
    const { name, expertise, description, location, contactInfo, priceDescription } = req.body;
    const imageUrl = req.file ? `/uploads/${req.file.filename}` : '';

    const query = `
      INSERT INTO artisans
      (name, skill, description, address, phone, price_description, image_url, is_available, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, 1, NOW(), NOW())
    `;

    const [result] = await pool.query(query, [
      name,
      expertise,
      description,
      location,
      contactInfo,
      priceDescription,
      imageUrl
    ]);

    res.status(201).json({
      message: 'Artisan created successfully',
      id: result.insertId,
      imageUrl: imageUrl ? `http://localhost:${PORT}${imageUrl}` : ''
    });
  } catch (error) {
    console.error('Error creating artisan:', error);
    res.status(500).json({ error: 'Failed to create artisan' });
  }
});

// Start server
app.listen(PORT, async () => {
  console.log(`Server running on port ${PORT}`);
  await checkConnection();
});
