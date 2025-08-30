const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// GET /api/users - return users.json
app.get('/api/users', (req, res) => {
    const usersPath = path.join(__dirname, '../users.json');
    fs.readFile(usersPath, 'utf8', (err, data) => {
        if (err) return res.status(500).json({ error: 'Failed to read users file' });
        res.json(JSON.parse(data));
    });
});

// POST /api/users - save users.json
app.post('/api/users', (req, res) => {
    const usersPath = path.join(__dirname, '../users.json');
    const usersData = JSON.stringify(req.body, null, 2);
    fs.writeFile(usersPath, usersData, 'utf8', (err) => {
        if (err) return res.status(500).json({ error: 'Failed to save users file' });
        res.json({ message: 'Users saved successfully' });
    });
});

// GET /api/calendars - return us_holidays.json
app.get('/api/holidays', (req, res) => {
    const holidaysPath = path.join(__dirname, '../holidays.json');
    fs.readFile(holidaysPath, 'utf8', (err, data) => {
        if (err) return res.status(500).json({ error: 'Failed to read holidays file' });
        res.json(JSON.parse(data));
    });
});

// POST /api/holidays - save holidays.json
app.post('/api/holidays', (req, res) => {
    const holidaysPath = path.join(__dirname, '../holidays.json');
    const holidaysData = JSON.stringify(req.body, null, 2);
    fs.writeFile(holidaysPath, holidaysData, 'utf8', (err) => {
        if (err) return res.status(500).json({ error: 'Failed to save holidays file' });
        res.json({ message: 'Holidays saved successfully' });
    });
});

// GET /api/schedule - return schedule.json
app.get('/api/schedule', (req, res) => {
    const schedulePath = path.join(__dirname, '../schedule.json');
    fs.readFile(schedulePath, 'utf8', (err, data) => {
        if (err) {
            // If file not found, return empty array (first time use)
            if (err.code === 'ENOENT') return res.json([]);
            return res.status(500).json({ error: 'Failed to read schedule file' });
        }
        res.json(JSON.parse(data));
    });
});

// POST /api/schedule - save schedule.json
app.post('/api/schedule', (req, res) => {
    const schedulePath = path.join(__dirname, '../schedule.json');
    const scheduleData = JSON.stringify(req.body, null, 2);
    fs.writeFile(schedulePath, scheduleData, 'utf8', (err) => {
        if (err) return res.status(500).json({ error: 'Failed to save schedule file' });
        res.json({ message: 'Schedule saved successfully' });
    });
});


// GET /api/calendars - return us_holidays.json
app.get('/api/holidays5', (req, res) => {
    const holidaysPath = path.join(__dirname, '../holidays5.json');
    fs.readFile(holidaysPath, 'utf8', (err, data) => {
        if (err) return res.status(500).json({ error: 'Failed to read holidays5 file' });
        res.json(JSON.parse(data));
    });
});

// POST /api/holidays - save holidays.json
app.post('/api/holidays5', (req, res) => {
    const holidaysPath = path.join(__dirname, '../holidays5.json');
    const holidaysData = JSON.stringify(req.body, null, 2);
    fs.writeFile(holidaysPath, holidaysData, 'utf8', (err) => {
        if (err) return res.status(500).json({ error: 'Failed to save holidays5 file' });
        res.json({ message: 'Holidays5 saved successfully' });
    });
});

// GET /api/calendars - return us_holidays.json
app.get('/api/directors', (req, res) => {
    const holidaysPath = path.join(__dirname, '../directors.json');
    fs.readFile(holidaysPath, 'utf8', (err, data) => {
        if (err) return res.status(500).json({ error: 'Failed to read directors file' });
        res.json(JSON.parse(data));
    });
});

// POST /api/holidays - save holidays.json
app.post('/api/directors', (req, res) => {
    const holidaysPath = path.join(__dirname, '../directors.json');
    const holidaysData = JSON.stringify(req.body, null, 2);
    fs.writeFile(holidaysPath, holidaysData, 'utf8', (err) => {
        if (err) return res.status(500).json({ error: 'Failed to save directors file' });
        res.json({ message: 'directors saved successfully' });
    });
});

// GET /api/calendars - return us_holidays.json
app.get('/api/rotation_2025', (req, res) => {
    const holidaysPath = path.join(__dirname, '../rotation_2025.json');
    fs.readFile(holidaysPath, 'utf8', (err, data) => {
        if (err) return res.status(500).json({ error: 'Failed to read directors file' });
        res.json(JSON.parse(data));
    });
});

// POST /api/holidays - save holidays.json
app.post('/api/rotation_2025', (req, res) => {
    const holidaysPath = path.join(__dirname, '../rotation_2025.json');
    const holidaysData = JSON.stringify(req.body, null, 2);
    fs.writeFile(holidaysPath, holidaysData, 'utf8', (err) => {
        if (err) return res.status(500).json({ error: 'Failed to save directors file' });
        res.json({ message: 'directors saved successfully' });
    });
});

// GET /api/calendars - return us_holidays.json
app.get('/api/rotation_2026', (req, res) => {
    const holidaysPath = path.join(__dirname, '../rotation_2026.json');
    fs.readFile(holidaysPath, 'utf8', (err, data) => {
        if (err) return res.status(500).json({ error: 'Failed to read directors file' });
        res.json(JSON.parse(data));
    });
});

// POST /api/rotation_2026 - save rotation_2026.json
app.post('/api/rotation_2026', (req, res) => {
    const rotationPath = path.join(__dirname, '../rotation_2026.json');
    const rotationData = JSON.stringify(req.body, null, 2);
    fs.writeFile(rotationPath, rotationData, 'utf8', (err) => {
        if (err) return res.status(500).json({ error: 'Failed to save rotation_2026 file' });
        res.json({ message: 'Rotation for 2026 saved successfully' });
    });
});

// GET /api/calendars - return us_holidays.json
app.get('/api/rotation_2027', (req, res) => {
    const holidaysPath = path.join(__dirname, '../rotation_2027.json');
    fs.readFile(holidaysPath, 'utf8', (err, data) => {
        if (err) return res.status(500).json({ error: 'Failed to read directors file' });
        res.json(JSON.parse(data));
    });
});

// POST /api/rotation_2026 - save rotation_2026.json
app.post('/api/rotation_2027', (req, res) => {
    const rotationPath = path.join(__dirname, '../rotation_2027.json');
    const rotationData = JSON.stringify(req.body, null, 2);
    fs.writeFile(rotationPath, rotationData, 'utf8', (err) => {
        if (err) return res.status(500).json({ error: 'Failed to save rotation_2027 file' });
        res.json({ message: 'Rotation for 2028 saved successfully' });
    });
});

// GET /api/calendars - return us_holidays.json
app.get('/api/rotation_2028', (req, res) => {
    const holidaysPath = path.join(__dirname, '../rotation_2028.json');
    fs.readFile(holidaysPath, 'utf8', (err, data) => {
        if (err) return res.status(500).json({ error: 'Failed to read directors file' });
        res.json(JSON.parse(data));
    });
});

// POST /api/rotation_2026 - save rotation_2026.json
app.post('/api/rotation_2028', (req, res) => {
    const rotationPath = path.join(__dirname, '../rotation_2028.json');
    const rotationData = JSON.stringify(req.body, null, 2);
    fs.writeFile(rotationPath, rotationData, 'utf8', (err) => {
        if (err) return res.status(500).json({ error: 'Failed to save rotation_2028 file' });
        res.json({ message: 'Rotation for 2028 saved successfully' });
    });
});

// GET /api/calendars - return us_holidays.json
app.get('/api/rotation_2029', (req, res) => {
    const holidaysPath = path.join(__dirname, '../rotation_2029.json');
    fs.readFile(holidaysPath, 'utf8', (err, data) => {
        if (err) return res.status(500).json({ error: 'Failed to read directors file' });
        res.json(JSON.parse(data));
    });
});

// POST /api/rotation_2026 - save rotation_2026.json
app.post('/api/rotation_2029', (req, res) => {
    const rotationPath = path.join(__dirname, '../rotation_2029.json');
    const rotationData = JSON.stringify(req.body, null, 2);
    fs.writeFile(rotationPath, rotationData, 'utf8', (err) => {
        if (err) return res.status(500).json({ error: 'Failed to save rotation_2029 file' });
        res.json({ message: 'Rotation for 2028 saved successfully' });
    });
});

// GET /api/calendars - return us_holidays.json
app.get('/api/rotation_2030', (req, res) => {
    const holidaysPath = path.join(__dirname, '../rotation_2030.json');
    fs.readFile(holidaysPath, 'utf8', (err, data) => {
        if (err) return res.status(500).json({ error: 'Failed to read directors file' });
        res.json(JSON.parse(data));
    });
});

// POST /api/rotation_2026 - save rotation_2026.json
app.post('/api/rotation_2030', (req, res) => {
    const rotationPath = path.join(__dirname, '../rotation_2030.json');
    const rotationData = JSON.stringify(req.body, null, 2);
    fs.writeFile(rotationPath, rotationData, 'utf8', (err) => {
        if (err) return res.status(500).json({ error: 'Failed to save rotation_2030 file' });
        res.json({ message: 'Rotation for 2028 saved successfully' });
    });
});

// Define a simple route
app.get('/', (req, res) => {
    res.send('Welcome to the Node.js backend!');
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});