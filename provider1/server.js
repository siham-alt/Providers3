const express = require('express');
const app = express();

class AppleProvider {
    async getTopMusics() {
        const r = await fetch('https://itunes.apple.com/fr/rss/topsongs/limit=10/json');
        if (!r.ok) throw new Error('Apple a répondu ' + r.status);
        const data = await r.json();

       const musics = data.feed.entry.map((s, i) => ({
    rang: i + 1,
    titre: s['im:name'].label,
    artiste: s['im:artist'].label,
    image: s['im:image'].at(-1).label
}));
        return { provider: 'Provider 1 : Apple', source: 'api apple', musics };
    }
}

const provider = new AppleProvider();

app.get('/api/getTopMusics', async (req, res) => {
    try {
        res.json(await provider.getTopMusics());
    } catch (e) {
        res.status(502).json({ erreur: e.message });
    }
});

app.listen(4000, () => console.log('Provider 1 sur le port 4000'));