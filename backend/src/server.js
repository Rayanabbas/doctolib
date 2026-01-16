require('dotenv').config();
const express = require('express');
const cors = require('cors');

const home = require('./routes/home');
const search = require('./routes/search');
const appointments = require('./routes/appointments');
const health = require('./routes/health');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/home', home);
app.use('/api/search', search);
app.use('/api/appointments', appointments);
app.use('/api/health', health);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`✅ API http://localhost:${PORT}`));
