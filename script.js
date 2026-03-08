let currentFilter = 'all'; // 'all', 'fav', ou '1', '2', etc.

function filterAccounts() {
    const query = document.getElementById('searchInput').value.toLowerCase();
    const list = document.getElementById('accountList');
    const favorites = JSON.parse(localStorage.getItem('favs')) || [];
    
    list.innerHTML = ''; 

    let filtered = planComptable.filter(item => 
        item.code.startsWith(query) || item.libelle.toLowerCase().includes(query)
    );

    // Appliquer les filtres de navigation (Classes ou Favoris)
    if (currentFilter === 'fav') {
        filtered = filtered.filter(item => favorites.includes(item.code));
    } else if (currentFilter !== 'all') {
        filtered = filtered.filter(item => item.classe === currentFilter);
    }

    if(filtered.length === 0) {
        list.innerHTML = `<p style="text-align:center; padding:50px; color:gray;">Aucun résultat.</p>`;
        return;
    }

    filtered.forEach((item) => {
        const isFav = favorites.includes(item.code);
        const card = document.createElement('div');
        card.className = 'account-card';
        card.innerHTML = `
            <div class="acc-main" onclick="toggleDetails('${item.code}')">
                <div class="acc-info">
                    <div class="acc-code">${item.code}</div>
                    <div>
                        <div class="acc-label">${item.libelle}</div>
                        <div class="acc-class">Classe ${item.classe}</div>
                    </div>
                </div>
                <i class="fa-star ${isFav ? 'fas text-yellow' : 'far'}" onclick="toggleFav(event, '${item.code}')"></i>
            </div>
            <div class="acc-details" id="details-${item.code}">
                <p><strong>Définition :</strong> ${item.definition || 'Aucune définition disponible.'}</p>
            </div>
        `;
        list.appendChild(card);
    });
}

// Fonction pour afficher/masquer la définition
function toggleDetails(code) {
    const el = document.getElementById(`details-${code}`);
    el.style.display = el.style.display === 'block' ? 'none' : 'block';
}

// Fonction Favoris
function toggleFav(event, code) {
    event.stopPropagation(); // Empêche d'ouvrir la définition quand on clique sur l'étoile
    let favorites = JSON.parse(localStorage.getItem('favs')) || [];
    if (favorites.includes(code)) {
        favorites = favorites.filter(id => id !== code);
    } else {
        favorites.push(code);
    }
    localStorage.setItem('favs', JSON.stringify(favorites));
    filterAccounts();
}

// Gestion de la navigation basse
function setFilter(filter, element) {
    currentFilter = filter;
    document.querySelectorAll('.nav-item').forEach(nav => nav.classList.remove('active'));
    element.classList.add('active');
    filterAccounts();
}

// Aide (Simple alerte pour l'instant)
function showHelp() {
    alert(
        "📘 GUIDE COMPTAPRO\n\n" +
        "🔍 RECHERCHE : Tapez un numéro ou un libellé.\n" +
        "💡 DÉFINITION : Cliquez sur un compte pour lire sa note.\n" +
        "📋 COPIER : Cliquez sur l'icône copier pour utiliser le numéro ailleurs.\n" +
        "⭐ FAVORIS : Marquez vos comptes fréquents avec l'étoile.\n\n" +
        "Conforme aux normes OHADA."
    );
}

window.onload = filterAccounts;