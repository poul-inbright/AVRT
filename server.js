const express = require('express');
const multer = require('multer');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const axios = require('axios');
const bcrypt = require('bcryptjs');
const jwt   = require('jsonwebtoken')

const app = express();
app.use(cors());
app.use(express.json());

const uploadDir = './static';
const jsonFile  = 'items.json';

const MASTER_KEY = "milsonA5908"

app.post('/avrt/cgi/login', async (req, res) => {
    let user_db = []
    if (fs.existsSync("users.json")){
        user_db = JSON.parse(fs.readFileSync("users.json"))
    }

    const user = user_db.find(u => u.email === req.body.email);
    if (!user || !(await bcrypt.compare(req.body.password, user.password))) {
        return res.status(401).send("Invalid credentials");
    }

    // Create a JWT (The "Passport" for the frontend)
    const token = jwt.sign({ email: user.email }, MASTER_KEY, { expiresIn: '1h' });
    res.json({ token: token, email: user.email, i18n: user.i18n });
});

if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir);

// --- NEW: Route to load existing products ---
app.get('/avrt/cgi/get_products', (req, res) => {
    if (fs.existsSync(jsonFile)) {
        const data = fs.readFileSync(jsonFile);
        res.json(JSON.parse(data));
    } else {
        res.json([]); // Return empty list if file doesn't exist yet
    }
});

const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, uploadDir),
    filename: (req, file, cb) => { return cb(null, file.originalname); }
});

const upload = multer({ storage: storage });

app.post('/avrt/cgi/save_products', upload.array('images', 1024), async (req, res) => {
    try {
        const items = JSON.parse(req.body.items);
        fs.writeFileSync(jsonFile, JSON.stringify(items, null, 4));
        res.send('Inventory saved and images uploaded successfully!');
    } catch (error) {
        res.status(500).send(error.message);
    }
});

app.listen(3000, () => console.log('Server: http://localhost:3000'));
