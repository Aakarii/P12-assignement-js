const folderName = "smartphones";
let products;

fetch(`data/${folderName}/products.json`)
  .then(res => res.json())
  .then(data => {
    console.log(data);
    products = data.products

  // Ecrivez ici le code à exécuter pour afficher les produits dans la page HTML
  // je vais chercher ma section dans le document
  let section = document.querySelector("#productsContainer")
  section.innerHTML = ""

  // pour chaque produit de mon tableau 
  // j'appelle createproductCard et j'ajoute la carte dans la section 
  products.forEach(p => { 
    section.innerHTML += createProductCard(p)
    
  })




    // je récupère l'id du select
    let selectTri = document.getElementById("sort-products")

    // j'écoute le changement sur le menu déroulant
    selectTri.addEventListener("change", () => {

      // je crée une seule copie de products avant les if
      let tabTrie = products

      // je trie cette même variable selon l'option choisie
      if (selectTri.value === "price-ascending") {
        tabTrie.sort((a, b) => a.price - b.price)
      }

      if (selectTri.value === "price-descending") {
        tabTrie.sort((a, b) => b.price - a.price)
      }

      if (selectTri.value === "rating-ascending") {
        tabTrie.sort((a, b) => a.rating - b.rating)
      }

      if (selectTri.value === "rating-descending") {
        tabTrie.sort((a, b) => b.rating - a.rating)
      }

      if (selectTri.value === "alphabetical") {
        tabTrie.sort((a, b) => a.title.localeCompare(b.title))
      }

      // je vide la section et j'affiche "tabTrie" 
      section.innerHTML = ""
      tabTrie.forEach(p => {
        section.innerHTML += createProductCard(p)
      
      })

    })

    // je récupère tous les boutons favoris qui viennent d'être créés dans la page
    let boutonsFavoris = document.querySelectorAll(".favorite-button")

    // pour chacun des boutons favoris :
    boutonsFavoris.forEach(bouton => {
      // j'écoute le clic sur le bouton
      bouton.addEventListener("click", () => {
        // je cherche la carte produit parente la plus proche
        let carte = bouton.closest(".product-card")
        // j'ajoute ou je retire la classe "is-favorite" sur cette carte
        carte.classList.toggle("is-favorite")
      })
    })

    })








// Rôle : crée le code HTML d'une carte produit complete
// Paramètre : product, un objet => un smartphone
// Retour : la chaîne HTML de la carte
function createProductCard(product) {
  let template = `<article class="product-card">
          <a href="product.html" class="product-link">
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