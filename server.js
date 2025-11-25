const express = require('express');
const cors = require('cors');
const crypto = require('crypto');

const app = express();
const PORT = process.env.PORT || 3000;

//Configuração do middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));


const urlDatabase = {}; 

/**
 * Gera uma sequência hexadecimal aleatória de 6 caracteres.
 * @returns {string} IDunico
 */
const generateShortId = () => crypto.randomBytes(3).toString('hex');

// --- API ROUTES ---

/**
 * POST /api/shorten
 * Aceita uma URL longa e retorna um identificador abreviado.
 */
app.post('/api/shorten', (req, res) => {
    const { originalUrl } = req.body;

    // Validação Básica
    if (!originalUrl) {
        return res.status(400).json({ error: 'Original URL is required.' });
    }

    // Verificar duplicados para otimizar o armazenamento (opcional para MVP)
    const existingId = Object.keys(urlDatabase).find(
        key => urlDatabase[key].originalUrl === originalUrl
    );

    if (existingId) {
        return res.json({ 
            originalUrl, 
            shortUrl: `http://localhost:${PORT}/${existingId}`,
            id: existingId 
        });
    }

    // Cria uma nova entrada
    const id = generateShortId();
    
    urlDatabase[id] = {
        originalUrl,
        clicks: 0,
        createdAt: new Date()
    };

    console.log(`[NEW LINK] ID: ${id} -> ${originalUrl}`);

    res.status(201).json({
        originalUrl,
        shortUrl: `http://localhost:${PORT}/${id}`,
        id
    });
});

/**
 * GET /api/stats/:id
 * Obtenha análises para um URL curto específico.
 */
app.get('/api/stats/:id', (req, res) => {
    const { id } = req.params;
    const entry = urlDatabase[id];

    if (!entry) {
        return res.status(404).json({ error: 'URL ID not found.' });
    }

    res.json(entry);
});

// --- REDIRECT LOGIC ---

/**
 * GET /:id
 * Responsável pelo redirecionamento para o URL original.
 */
app.get('/:id', (req, res) => {
    const { id } = req.params;
    const entry = urlDatabase[id];

    if (entry) {
        // Update Analytics
        entry.clicks++; 
        return res.redirect(entry.originalUrl);
    }

    // Recurso alternativo para IDs inválidos
    res.status(404).send('<h1>404 - Link not found</h1>');
});

// Server Initialization
app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
    console.log(`Environment: Development (In-Memory Storage)`);
});