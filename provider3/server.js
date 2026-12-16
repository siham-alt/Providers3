const express = require('express');
const app = express();

class SimulationProvider {
    async getTopMusics() {
        const musics = [
            { rang: 1, titre: 'Flowers', artiste: 'Miley Cyrus' },
            { rang: 2, titre: 'Starboy', artiste: 'The Weeknd' },
            { rang: 3, titre: 'Levitating', artiste: 'Dua Lipa' }
        ];
        return { provider: 'Provider 3 : Simulation', source: 'simulation', musics };
    }
}

const provider = new SimulationProvider();

app.get('/api/getTopMusics', async (req, res) => {
    res.json(await provider.getTopMusics());
});

app.listen(4000, () => console.log('Provider 3 sur le port 4000'));