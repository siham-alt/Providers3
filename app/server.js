const express = require('express');
const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

class RemoteProvider {
    constructor(url) {
        this.url = url;
    }

    async getTopMusics() {
        const r = await fetch(this.url + '/api/getTopMusics');
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.json();
    }
}

class MusicService {
    constructor(providers) {
        this.providers = providers;
    }

    async getAllTopMusics() {
        const resultats = await Promise.allSettled(
            this.providers.map(p => p.getTopMusics())
        );
        return resultats.map((r, i) =>
            r.status === 'fulfilled'
                ? r.value
                : { provider: this.providers[i].url, erreur: r.reason.message }
        );
    }
}

const urls = (process.env.PROVIDERS || '').split(',').filter(Boolean);
const service = new MusicService(urls.map(u => new RemoteProvider(u)));

app.get('/api/top', async (req, res) => {
    res.json(await service.getAllTopMusics());
});

// app.post('/contact', (req, res) => {
//     console.log('Contact reçu :', req.body);
//     res.send('<h1>Merci, message reçu !</h1><a href="/">Retour</a>');
// });

app.listen(3000, () => console.log('App sur le port 3000'));