const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const path = require('path');
require('dotenv').config();

const connectDB = require('./config/db');

const app = express();

// Middleware
app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(morgan('dev'));

// Connect to Database
connectDB();

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/menus', require('./routes/menuRoutes'));
app.use('/api/selections', require('./routes/selectionRoutes'));
app.use('/api/tickets', require('./routes/ticketRoutes'));
app.use('/api/analytics', require('./routes/analyticsRoutes'));

// Serve static assets in production
// if (process.env.NODE_ENV === 'production') {
    // app.use(express.static(path.join(__dirname, '../frontend/dist')));
    
    // app.get('*', (req, res) => 
    //    res.sendFile(path.resolve(__dirname, '../', 'frontend', 'dist', 'index.html'))
    // );
// }
//     app.get('/', (req, res) => {
//         res.send('Hostel Management API Running');
//     });
// }

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
