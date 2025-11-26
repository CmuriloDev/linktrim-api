const crypto = require('crypto');

//Banco de Dados
const urlDatabase = {};

const generateShortId = () => crypto.randomBytes(3).toString('hex');

exports.shortenUrl = (req, res) => {
    const { originalUrl } = req.body;

    if (!originalUrl) {
        return res.status(400).json({ error: 'URL is required' });
    }

    const id = generateShortId();
    urlDatabase[id] = {
        originalUrl,
        clicks: 0,
        createdAt: new Date()
    };

    // Variáveis de ambiente para o host
    const baseUrl = req.get('host'); 
    const protocol = req.protocol;

    res.status(201).json({
        originalUrl,
        shortUrl: `${protocol}://${baseUrl}/${id}`,
        id
    });
};

exports.redirectUrl = (req, res) => {
    const { id } = req.params;
    const entry = urlDatabase[id];

    if (entry) {
        entry.clicks++;
        return res.redirect(entry.originalUrl);
    }
    res.status(404).send('<h1>404 - Link not found</h1>');
};

exports.getStats = (req, res) => {
    const { id } = req.params;
    const entry = urlDatabase[id];

    if (!entry) return res.status(404).json({ error: 'Not found' });

    res.json(entry);
};