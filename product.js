const folderName = "smartphones"
const params = new URLSearchParams(document.location.search)
const productId = params.get("id")

fetch(`data/${folderName}/products.json`)
    .then(rep => rep.json())
    .then(data => {
        // on cherche le smartphone correspondant à l'id de l'url 
        let produitTrouve = data.products.find(p => p.id == productId)

        if (produitTrouve) {
            affiche(produitTrouve)
        }
    })

function affiche(product) {

    let main = document.querySelector(".product-page")

    let template = `
    <article class="product-layout" aria-labelledby="product-title">
        <section class="product-gallery" aria-label="Images du produit">
            <div class="product-main-image">
                <img src="${product.thumbnail}" alt="${product.title}, vue principale">
            </div>
            <div class="product-thumbnails" aria-label="Autres vues du produit">
                <img src="${product.images[0]}" alt="${product.title}, vue 1">
                <img src="${product.images[1]}" alt="${product.title}, vue 2">
                <img src="${product.images[2]}" alt="${product.title}, vue 3">
            </div>
        </section>

        <section class="product-summary">
            <p class="product-brand">${product.brand}</p>
            <h1 id="product-title">${product.title}</h1>

            <div class="product-rating" aria-label="Note : ${product.rating} sur 5">
                <span class="rating-stars" aria-hidden="true">
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-regular fa-star"></i>
                <i class="fa-regular fa-star"></i>
                </span>
                <span>${product.rating} / 5</span>
            </div>

            <p class="product-price">${product.price} €</p>
            <p class="product-availability"><i class="fa-solid fa-circle-check" aria-hidden="true"></i> En stock — ${product.stock} disponibles</p>
            <p class="product-short-description">${product.description}</p>

            <div class="product-purchase">
                <div class="product-quantity">
                <label for="quantity">Quantité</label>
                <input id="quantity" name="quantity" type="number" min="1" max="${product.stock}" value="1">
                </div>
                <button class="button button-primary product-add-button" type="button">
                <i class="fa-solid fa-cart-shopping" aria-hidden="true"></i>
                Ajouter au panier
                </button>
            </div>
            <p class="product-reference">Référence produit : ${product.id}</p>
        </section>
    </article>`

    main.insertAdjacentHTML("beforeend", template)
}
