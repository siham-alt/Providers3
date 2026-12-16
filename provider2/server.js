const express = require('express');
const app = express();

class DeezerProvider {
    async getTopMusics() {
        const r = await fetch('https://api.deezer.com/chart/0/tracks?limit=10');
        if (!r.ok) throw new Error('Deezer a répondu ' + r.status);
        const data = await r.json();

     const musics = data.data
    .filter(t => t.title && t.artist)
    .map((t, i) => ({
        rang: i + 1,
        titre: t.title,
        artiste: t.artist.name,
        image: t.album?.cover_medium
    }));
        return { provider: 'Provider 2 : Deezer', source: 'api deezer', musics };
    }
}

const provider = new DeezerProvider();

app.get('/api/getTopMusics', async (req, res) => {
    try {
        res.json(await provider.getTopMusics());
    } catch (e) {
        res.status(502).json({ erreur: e.message });
    }
});

app.listen(4000, () => console.log('Provider 2 sur le port 4000'));