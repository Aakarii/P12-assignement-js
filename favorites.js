// je recup la section dans le doc ou je vais afficher mes favoris 
let section = document.querySelector("#productsContainer")

// je mets à jour le compteur de favoris dès le chargement de la page
let compteur = document.getElementById("favorites-count")
if (compteur) {
    compteur.textContent = numberOfItems()
}

// je recup le tableau des produits save dans le localStorage
let mesFavoris = getItems()

// je vide la section 
section.innerHTML = ""

// je verifie si j'ai au moins un favori enregistré
if (mesFavoris.length === 0) {
    // si le tableau est vide j'affiche un message 
    section.innerHTML = "<p>Vous n'avez aucun smartphone en favoris pour le moment.</p>"
}
else {
    // sinon pour chaque produit de mon tableau 
    // j'appelle createProductCard et j'ajoute la carte dans la section
    mesFavoris.forEach(p => {
        section.insertAdjacentHTML("beforeend", createProductCard(p))
    })
}


// j'écoute le click directement sur la section pour pouvoir retirer un favori 
let boutons = document.querySelectorAll(".favorite-button")
boutons.forEach(btn=>{
    btn.addEventListener("click", (event) => {
    // je vérifie si on a cliqué sur le bouton favori
    // source MDN - event.target récupère l'élément précis qui a été cliqué
    // source MDN - closest remonte dans les parents pour vérifier si l'élément cliqué fait partie du bouton favori sinon retourne rien 
    let carte = btn.closest(".product-card")

    
        // je récupère la carte de produit parente
        
        // je récupère l'id du produit
        let productId = Number(carte.dataset.id)
        // je supprime ce produit du localStorage
        removeItem(productId)
        // je supprime directement la carte de l'affichage 
        carte.remove()

        // je met à jour le compteur
        if (compteur) {
            compteur.textContent = numberOfItems()
        }

        // si c'était le dernier favori, j'affiche le message vide
        if (numberOfItems() === 0) {
            section.innerHTML = "<p>Vous n'avez aucun smartphone en favori pour le moment.</p>"
        }

    })
})







// Rôle : crée le code HTML d'une carte produit complete
// Paramètre : product, un objet => un smartphone
// Retour : la chaîne HTML de la carte
function createProductCard(product) {
    // je verifie si ce produit est déjà enregirste dans mes favoris 
    let isFavorite = findItem(product.id).length > 0
    // si oui j'ajoute la class is favorite des la creation de la carte
    let classeFavori = isFavorite ? "is-favorite" : ""



    let template = `<article class="product-card ${classeFavori}" data-id="${product.id}">
        <a href="product.html?id=${product.id}" class="product-link">
            <div class="product-image">
            <img src="${product.thumbnail}" alt="${product.title}, vue de face">

            </div>
            <div class="product-info">
            <p class="product-brand">${product.brand}</p>
            <h3>${product.title}</h3>
            <p class="product-description">${product.description}</p>
            <div class="product-meta flex align-center space-between">
                <span class="product-rating"><i class="fa-solid fa-star" aria-hidden="true"></i> ${product.rating}</span>
                <span class="product-stock">${product.stock} en stock</span>
            </div>
            <p class="product-price">${product.price} €</p>
            </div>
        </a>
        <div class="favorite-button-wrapper hidden">
            <button class="favorite-button" type="button" aria-label="Ajouter ${product.title} aux favoris">
            <i class="fa-regular fa-heart" aria-hidden="true"></i>
            <i class="fa-solid fa-heart hidden" aria-hidden="true"></i>
            </button>
        </div>
        </article>`

    return template
}


// Role : récupère la liste des elements stockés dans le localStorage a la clé favorites
// Parametre : aucun
// Retour : un tableau contenant les éléments stockés, ou un tableau vide 
function getItems() {
    // je récupère le texte dans localStorage, je le retransforme en tableau JS (ou tableau vide si rien n'est enregistré)
    return JSON.parse(localStorage.getItem("favorites")) || []
}


// Role : supprime du panier l'element correspondant à l'identifiant fourni
// Parametre : id (number) - l'identifiant de l'element à supprimer 
// Retour : aucun
function removeItem(id) {
    let items = getItems()
    let newItems = items.filter(item => item.id !== id)
    localStorage.setItem("favorites", JSON.stringify(newItems))
}


// Role : retourn le nombre d'element présents dans le localStorage a la clé favorites
// Parametre : aucun
// Retour : Number - le nombre total d'elements dans le localStorage 
function numberOfItems() {
    return getItems().length
}

// Role : Recherche un item connaissant son identifiant
// Parametre : id (number) - l'identifiant de l'element recherché
// Retour : l'element correspondant (vide si aucun resulat)
function findItem(id) {
    let item = getItems()
    return item.filter(i => { return i.id === id })
}