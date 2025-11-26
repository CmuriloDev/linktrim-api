const express = require('express');
const cors = require('cors');
const urlRoutes = require('./src/routes/urlRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Rotas Importadas
app.use('/', urlRoutes);

// Iniciar
app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
    console.log(`Architecture: MVC Implementation`);
});