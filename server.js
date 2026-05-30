require('dotenv').config();
const express = require('express');
const cookieParser = require('cookie-parser');


const app = express();



// Middlewares
app.use(express.json());
app.use(cookieParser());

// Rutas
app.get('/', (req, res) => {
  res.send('JWT Auth API running');
});

app.use('/api/auth', require('./routes/auth'));
app.use('/api/profile', require('./routes/profile'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
