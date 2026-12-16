function creerImage(m) {
    // Icône de remplacement si pas d'image (ou si elle ne charge pas)
    const vide = document.createElement('div');
    vide.className = 'pochette vide';
    vide.textContent = '♪';

    if (!m.image) return vide;

    const img = document.createElement('img');
    img.className = 'pochette';
    img.src = m.image;
    img.alt = '';
    img.loading = 'lazy';
    img.onerror = () => img.replaceWith(vide);
    return img;
}

function creerLigne(m) {
    const li = document.createElement('li');
    
    const rang = document.createElement('span');
    rang.className = 'rang';
    rang.textContent = m.rang;

    const texte = document.createElement('div');
    texte.className = 'texte';
    const titre = document.createElement('strong');
    titre.textContent = m.titre;
    const artiste = document.createElement('small');
    artiste.textContent = m.artiste;
    texte.append(titre, artiste);

    li.append(rang, creerImage(m), texte);
    return li;
}

function creerCarte(p) {
    const carte = document.createElement('section');
    carte.className = 'carte';

    const titre = document.createElement('h2');
    titre.textContent = p.provider;

    const badge = document.createElement('span');
    badge.className = 'badge';
    carte.append(titre, badge);

    if (p.erreur) {
        badge.classList.add('erreur');
        badge.textContent = 'indisponible';
        const cause = document.createElement('p');
        cause.className = 'cause';
        cause.textContent = p.erreur;
        carte.append(cause);
        return carte;
    }

    badge.classList.add(p.source === 'simulation' ? 'sim' : 'live');
    badge.textContent = p.source;

    const liste = document.createElement('ol');
    p.musics.forEach(m => liste.append(creerLigne(m)));
    carte.append(liste);
    return carte;
}

async function afficher() {
    const conteneur = document.getElementById('cartes');

    try {
        const reponse = await fetch('/api/top');
        const providers = await reponse.json();
        conteneur.textContent = '';
        providers.forEach(p => conteneur.append(creerCarte(p)));
    } catch (e) {
        conteneur.textContent = 'Erreur : ' + e.message;
    }
}

afficher();