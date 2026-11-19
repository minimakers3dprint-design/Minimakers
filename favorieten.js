document.addEventListener("DOMContentLoaded", () => {
    // Alleen uitvoeren op de favorieten-pagina
    const favoritesGrid = document.getElementById("favorites-grid");
    if (!favoritesGrid) return;

    // Haal favorieten op uit localStorage (pas de sleutel "minimakers_favorites" aan als jullie in script.js een andere naam gebruiken)
    const favorites = JSON.parse(localStorage.getItem("minimakers_favorites")) || [];

    if (favorites.length === 0) {
        favoritesGrid.innerHTML = '<p style="grid-column: 1 / -1; text-align: center; color: var(--text-muted); padding: 40px 0;">Je hebt nog geen favorieten toegevoegd. Klik op een hartje bij een product om het hier te bewaren!</p>';
        return;
    }

    favoritesGrid.innerHTML = "";

    favorites.forEach(product => {
        const card = document.createElement("article");
        card.classList.add("product-card");
        
        card.innerHTML = `
            <div class="card-image-wrapper">
                <button class="favorite-btn active" data-id="${product.id}" title="Verwijder uit favorieten">♥</button>
                <img src="${product.image}" alt="${product.name}" class="product-image">
            </div>
            <div class="card-content">
                <h3 class="product-title">${product.name}</h3>
                <div class="price-tag">€${product.price.toFixed(2).replace('.', ',')}</div>
                <p class="product-description">Opgeslagen favoriet. <span class="eco-tag">🌱 Gemaakt van milieuvriendelijk PLA.</span></p>
                <button class="btn add-to-cart-btn" data-id="${product.id}" data-name="${product.name}" data-price="${product.price}" data-image="${product.image}">In winkelmand</button>
            </div>
        `;
        
        favoritesGrid.appendChild(card);
    });
});
