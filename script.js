const folderName = "smartphones";
let products;

fetch(`data/${folderName}/products.json`)
  .then(res => res.json())
  .then(data => {
    console.log(data)
    products = data.products

    // Ecrivez ici le code à exécuter pour afficher les produits dans la page HTML
    // je vais chercher ma section dans le document
    let section = document.querySelector("#productsContainer")
    section.innerHTML = ""

    // pour chaque produit de mon tableau 
    // j'appelle createproductCard et j'ajoute la carte dans la section 
    products.forEach(p => {
      section.insertAdjacentHTML("beforeend", createProductCard(p))
    })




    // je récupère l'id du select
    let selectTri = document.getElementById("sort-products")

    // j'écoute le changement sur le menu déroulant
    selectTri.addEventListener("change", () => {

      // je crée un tab de products avant les if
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

      // pour chaque produit de mon tableau 
      // j'appelle createproductCard et j'ajoute la carte dans la section 
      section.innerHTML = ""
      tabTrie.forEach(p => {
        section.insertAdjacentHTML("beforeend", createProductCard(p))
      })

    })


    // je récupère tout les boutons qui on name=brand
    let radiosMarque = document.querySelectorAll('input[name="brand"]')
    // je parcours chaque bouton radio de ma liste
    radiosMarque.forEach(radio => {
      // j'écoute le clic ou change de bouton
      radio.addEventListener("change", () => {
        // je filtre les produits qui ont la même marque que le bouton coché
        let tabMarque = products.filter(p => p.brand === radio.value)
        // je vide le contenu actuel de ma section
        section.innerHTML = ""
        // je parcours les produits filtrés et je les ajoute un par nu dans ma section
        tabMarque.forEach(p => {
          // je crée le HTML du produit (createProductCard) et je le colle à la suite dans la section ("beforeend")
          section.insertAdjacentHTML("beforeend", createProductCard(p))
        })
      })
    })

    // je récupère la barre de recherche grâce à son id
    let inputRecherche = document.getElementById("search-products")

    // j'écoute quand l'utilisateur valide sa recherche
    inputRecherche.addEventListener("change", () => {
      // je récupère ce que l'utilisateur a tapé et je mets en minuscules pour éviter les erreurs de majuscules
      let recherche = inputRecherche.value.toLowerCase()

      // je filtre les produits en mettant aussi leur titre en minuscules pour vérifier s'il contient le mot tapé
      let tabRecherche = products.filter(p =>
        p.title.toLowerCase().includes(recherche))
      // je vide le contenu actuel de ma section
      section.innerHTML = ""
      // je parcours les produits trouvés et j'ajoute leur carte HTML à la fin de la section
      tabRecherche.forEach(p => {
        section.insertAdjacentHTML("beforeend", createProductCard(p))
      })
    })


    // je récupère l'id de l'input prix
    let inputPrix = document.getElementById("max-price")
    // je récupère le texte (1100€) à coté de prix maximum
    let textePrix = document.querySelector(".control-hint")
    // j'écoute le changement sur le curseur de prix
    inputPrix.addEventListener("change", () => {
      // je change le texte du prix avec la valeur du curseur ( MDN - textContent permet de modifié le texte)
      textePrix.textContent = "(" + inputPrix.value + " €"
      // je filtre le tableau products pour garder uniquement les produits
      // dont le prix est inférieur ou égal à la valeur choisie
      let tabPrix = products.filter(p => p.price <= inputPrix.value)


      // je vide la section HTML avant d'afficher les résultats
      section.innerHTML = ""
      // pour chaque produit filtré de mon tableau
      // j'appelle createProductCard et j'ajoute la carte dans la section
      tabPrix.forEach(p => {
        section.insertAdjacentHTML("beforeend", createProductCard(p))
      })

    })








    // j'écoute le clic directement sur la section 
    section.addEventListener("click", (event) => {
      // je vérifie si on a cliqué sur le bouton favori
      let bouton = event.target.closest(".favorite-button")

      if (bouton) {
        let carte = bouton.closest(".product-card")
        carte.classList.toggle("is-favorite")
      }
    })

  })










// Rôle : crée le code HTML d'une carte produit complete
// Paramètre : product, un objet => un smartphone
// Retour : la chaîne HTML de la carte
function createProductCard(product) {
  let template = `<article class="product-card">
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