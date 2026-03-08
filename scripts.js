// Les données peuvent être ici ou dans un fichier data.js à part
const data = [
    { c: "101", l: "Capital social", cl: "1", d: "Ressources durables apportées par les associés." },
    { c: "245", l: "Matériel informatique", cl: "2", d: "Ordinateurs et périphériques de l'entreprise." },
    { c: "401", l: "Fournisseurs", cl: "4", d: "Dettes envers les vendeurs de biens." },
    { c: "411", l: "Clients", cl: "4", d: "Créances sur les acheteurs." },
    { c: "521", l: "Banques", cl: "5", d: "Argent disponible en compte bancaire." },
    { c: "601", l: "Achats marchandises", cl: "6", d: "Biens destinés à la revente." }
    // Ajoute tes autres comptes ici...
];

let filtreActuel = 'all';

function chercher() {
    const txt = document.getElementById('search').value.toLowerCase();
    const liste = document.getElementById('liste');
    const favs = JSON.parse(localStorage.getItem('favs')) || [];
    liste.innerHTML = '';

    let resultats = data.filter(i => i.c.includes(txt) || i.l.toLowerCase().includes(txt));

    if (filtreActuel === 'fav') resultats = resultats.filter(i => favs.includes(i.c));
    else if (filtreActuel !== 'all') resultats = resultats.filter(i => i.cl === filtreActuel);

    resultats.forEach(i => {
        const estFav = favs.includes(i.c);
        liste.innerHTML += `
            <div class="card">
                <div class="acc-header" onclick="toggleDetails('${i.c}')">
                    <div class="acc-info">
                        <span class="code" id="num-${i.c}">${i.c}</span> 
                        <span class="label">${i.l}</span>
                    </div>
                    <div class="actions">
                        <i class="far fa-copy copy-btn" onclick="event.stopPropagation(); copierCode('${i.c}', event)" title="Copier le numéro"></i>
                        <i class="fa-star ${estFav ? 'fas active-star' : 'far'}" onclick="event.stopPropagation(); toggleFav('${i.c}')"></i>
                    </div>
                </div>
                <div class="def" id="d${i.c}">${i.d}</div>
            </div>`;
    });
}

function copierCode(code, event) {
    navigator.clipboard.writeText(code).then(() => {
        const btn = event.target;
        btn.classList.replace('fa-copy', 'fa-check');
        btn.style.color = '#22c55e';
        
        setTimeout(() => {
            btn.classList.replace('fa-check', 'fa-copy');
            btn.style.color = '';
        }, 1500);
    });
}

function toggleDetails(code) {
    const el = document.getElementById(`d${code}`);
    el.style.display = (el.style.display === 'block') ? 'none' : 'block';
}

function toggleFav(code) {
    let favs = JSON.parse(localStorage.getItem('favs')) || [];
    favs = favs.includes(code) ? favs.filter(x => x !== code) : [...favs, code];
    localStorage.setItem('favs', JSON.stringify(favs));
    chercher();
}

function filtrer(f) { 
    filtreActuel = f; 
    chercher(); 
}

function ouvrirClasses() { 
    document.getElementById('modal').style.display = 'flex'; 
}
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js')
      .then(reg => console.log('Service Worker enregistré !'))
      .catch(err => console.log('Erreur SW:', err));
  });
}

window.onload = chercher;