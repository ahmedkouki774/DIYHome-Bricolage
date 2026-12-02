// ============================================
// OUTILS POUR LE PANIER (localStorage)
// ============================================

// Récupérer le panier enregistré (ou un tableau vide s'il n'existe pas)
function getCart() {
    return JSON.parse(localStorage.getItem("cart")) || [];
}

// Sauvegarder le panier dans le navigateur
function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
}


// ============================================
// LISTE DES PRODUITS
// ============================================

let products = {
    1: {
        name: "Perceuse-visseuse 18V",
        category: "Menuiserie",
        price: 89.99,
        image: "images/produit1.jpg",
        description: "Découvrez notre perceuse-visseuse 18V, idéale pour vos travaux de bricolage. Elle permet de percer et visser facilement différents matériaux.",
        features: [
            "Puissance : 18V",
            "Batterie rechargeable",
            "Design ergonomique",
            "Utilisation facile",
            "Idéale pour le bricolage"
        ]
    },
    2: {
        name: "Kit peinture et pinceaux",
        category: "Peinture & Décoration",
        price: 34.99,
        image: "images/produit2.jpg",
        description: "Un kit complet de peinture avec pinceaux et rouleaux de qualité pour réussir tous vos travaux de décoration intérieure.",
        features: [
            "Plusieurs tailles de pinceaux",
            "Rouleau anti-goutte inclus",
            "Poils synthétiques durables",
            "Nettoyage facile",
            "Idéal pour murs et plafonds"
        ]
    },
    3: {
        name: "Coffret de tournevis",
        category: "Fixation & Visserie",
        price: 24.99,
        image: "images/produit3.jpg",
        description: "Un coffret pratique regroupant les tournevis indispensables pour tous vos montages, réparations et travaux de vissage.",
        features: [
            "Embouts plats et cruciformes",
            "Acier résistant",
            "Poignées antidérapantes",
            "Boîte de rangement incluse",
            "Prise en main confortable"
        ]
    },
    4: {
        name: "Marteau professionnel",
        category: "Menuiserie",
        price: 19.99,
        image: "images/produit4.jpg",
        description: "Un marteau robuste et équilibré, conçu pour planter et arracher les clous avec précision et confort.",
        features: [
            "Tête en acier forgé",
            "Manche ergonomique antidérapant",
            "Arrache-clou intégré",
            "Bonne absorption des chocs",
            "Adapté à tous travaux"
        ]
    },
    5: {
        name: "Boîte de vis et chevilles",
        category: "Visserie",
        price: 12.99,
        image: "images/produit5.jpg",
        description: "Un assortiment complet de vis et chevilles adaptées à différents types de murs et de supports.",
        features: [
            "Plusieurs diamètres et longueurs",
            "Compatible bois, plâtre et béton",
            "Boîte compartimentée",
            "Acier zingué anti-corrosion",
            "Prêt à l'emploi"
        ]
    },
    6: {
        name: "Kit de plomberie",
        category: "Plomberie",
        price: 29.99,
        image: "images/produit6.jpg",
        description: "Un ensemble d'outils et de joints essentiels pour réaliser vos petites réparations et installations sanitaires.",
        features: [
            "Clé et joints assortis",
            "Ruban d'étanchéité inclus",
            "Matériaux résistants à l'eau",
            "Facile à transporter",
            "Idéal pour dépannage rapide"
        ]
    }
};


// ============================================
// 1. PAGE DÉTAILS PRODUIT (produit.html)
// ============================================

// Trouver le produit choisi dans l'URL (?id=1, ?id=2, etc.)
function getSelectedProduct() {
    let params = new URLSearchParams(window.location.search);
    let id = params.get("id") || "1";
    return products[id] || products[1];
}

// Afficher les informations du produit sur produit.html
function displayProductDetails() {
    let product = getSelectedProduct();

    let productImage = document.getElementById("productImage");
    productImage.src = product.image;
    productImage.alt = product.name;

    document.getElementById("productCategory").textContent = product.category;
    document.getElementById("productName").textContent = product.name;
    document.getElementById("productPrice").textContent = product.price.toFixed(2).replace(".", ",") + " €";
    document.getElementById("productDescription").textContent = product.description;

    let featuresList = document.getElementById("productFeatures");
    featuresList.innerHTML = "";
    product.features.forEach(function (feature) {
        featuresList.innerHTML += "<li>" + feature + "</li>";
    });
}

function addToCart() {
    let quantity = parseInt(document.getElementById("quantity").value, 10);

    // Vérifier que la quantité est valide (entre 1 et 10)
    if (isNaN(quantity) || quantity < 1 || quantity > 10) {
        alert("Veuillez choisir une quantité entre 1 et 10.");
        return;
    }

    let selected = getSelectedProduct();

    let product = {
        name: selected.name,
        price: selected.price,
        image: selected.image,
        quantity: quantity
    };

    let cart = getCart();

    // Vérifier si le produit est déjà dans le panier
    let existingProduct = cart.find(item => item.name === product.name);

    if (existingProduct) {
        existingProduct.quantity += quantity;
    } else {
        cart.push(product);
    }

    saveCart(cart);

    alert("Produit ajouté au panier avec succès !");
    window.location.href = "panier.html";
}


// ============================================
// 2. PAGE PANIER (panier.html)
// ============================================

// Afficher les produits du panier
function displayCart() {
    let cartItems = document.getElementById("cart-items");
    let cartTotal = document.getElementById("cart-total");
    let cart = getCart();

    cartItems.innerHTML = "";

    // Si le panier est vide
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <div class="emoji">🛒</div>
                <h3>Votre panier est vide</h3>
                <p>Découvrez nos produits et ajoutez vos articles préférés.</p>

                <a href="produits.html" class="btn btn-primary">
                    Découvrir nos produits
                </a>
            </div>
        `;

        cartTotal.innerHTML = "";
        return;
    }

    let total = 0;

    // Afficher chaque produit
    cart.forEach(function (product) {
        let subtotal = product.price * product.quantity;
        total += subtotal;

        cartItems.innerHTML += `
            <div class="cart-item">
                <img src="${product.image}" alt="${product.name}">

                <div class="cart-item-info">
                    <h3>${product.name}</h3>

                    <p class="cart-item-price">
                        ${product.price.toFixed(2)} €
                    </p>

                    <p>
                        Sous-total :
                        ${subtotal.toFixed(2)} €
                    </p>
                </div>

                <div>
                    <label>Quantité :</label>
                    <input
                        type="number"
                        class="cart-quantity"
                        value="${product.quantity}"
                        min="1"
                    >
                </div>

                <button class="delete-btn">
                    Supprimer
                </button>
            </div>
        `;
    });

    // Afficher le total
    cartTotal.innerHTML = `
        <h2>
            Total : <span>${total.toFixed(2)} €</span>
        </h2>

        <div class="cart-buttons">
            <a href="produits.html" class="btn btn-back">
                Continuer mes achats
            </a>

            <a href="commande.html" class="btn btn-primary">
                Passer la commande
            </a>
        </div>
    `;

    // Écouter les changements de quantité
    let quantityInputs = document.querySelectorAll(".cart-quantity");
    quantityInputs.forEach(function (input, index) {
        input.addEventListener("change", function () {
            updateQuantity(index, input.value);
        });
    });

    // Écouter les clics sur les boutons "Supprimer"
    let deleteButtons = document.querySelectorAll(".delete-btn");
    deleteButtons.forEach(function (button, index) {
        button.addEventListener("click", function () {
            removeProduct(index);
        });
    });
}

// Modifier la quantité d'un produit
function updateQuantity(index, quantity) {
    quantity = parseInt(quantity, 10);

    if (isNaN(quantity) || quantity < 1) {
        alert("La quantité doit être au minimum 1.");
        displayCart();
        return;
    }

    let cart = getCart();
    cart[index].quantity = quantity;
    saveCart(cart);
    displayCart();
}

// Supprimer un produit du panier
function removeProduct(index) {
    if (confirm("Voulez-vous supprimer ce produit du panier ?")) {
        let cart = getCart();
        cart.splice(index, 1);
        saveCart(cart);
        displayCart();
    }
}


// ============================================
// 3. PAGE COMMANDE (commande.html)
// ============================================

// Calculer et afficher le résumé de la commande
function displayOrder() {
    let orderItems = document.getElementById("orderItems");
    let orderTotal = document.getElementById("orderTotal");
    let orderForm = document.getElementById("orderForm");
    let cart = getCart();

    orderItems.innerHTML = "";

    // Si le panier est vide, désactiver le bouton de confirmation
    if (cart.length === 0) {
        orderItems.innerHTML = `
            <p class="empty-order-text">
                Votre panier est vide.
            </p>
        `;

        orderTotal.textContent = "0,00 €";
        orderForm.querySelector("button[type='submit']").disabled = true;
        return;
    }

    let total = 0;

    cart.forEach(function (product) {
        let subtotal = product.price * product.quantity;
        total += subtotal;

        orderItems.innerHTML += `
            <div class="summary-item">
                <span>
                    ${product.name} x ${product.quantity}
                </span>

                <strong>
                    ${subtotal.toFixed(2)} €
                </strong>
            </div>
        `;
    });

    orderTotal.textContent = total.toFixed(2) + " €";
}

// Confirmer la commande lors de l'envoi du formulaire
function confirmOrder(event) {
    event.preventDefault();

    let cart = getCart();

    if (cart.length === 0) {
        alert("Votre panier est vide !");
        return;
    }

    // Calculer le total de la commande
    let total = 0;
    cart.forEach(function (product) {
        total += product.price * product.quantity;
    });

    // Récupérer les informations du client
    let order = {
        customer: {
            firstname: document.getElementById("firstname").value,
            lastname: document.getElementById("lastname").value,
            email: document.getElementById("email").value,
            phone: document.getElementById("phone").value,
            address: document.getElementById("address").value,
            city: document.getElementById("city").value,
            postal: document.getElementById("postal").value
        },
        products: cart,
        total: total,
        payment: document.querySelector('input[name="payment"]:checked').value,
        date: new Date().toLocaleString()
    };

    // Enregistrer la commande
    let orders = JSON.parse(localStorage.getItem("orders")) || [];
    orders.push(order);
    localStorage.setItem("orders", JSON.stringify(orders));

    // Vider le panier
    localStorage.removeItem("cart");

    // Afficher le message de confirmation
    document.getElementById("orderForm").style.display = "none";
    document.getElementById("successMessage").style.display = "block";

    displayOrder();
}


// ============================================
// LANCEMENT SELON LA PAGE ACTIVE
// ============================================

// Page produit
let addToCartBtn = document.getElementById("addToCartBtn");
if (addToCartBtn) {
    displayProductDetails();
    addToCartBtn.addEventListener("click", addToCart);
}

// Page panier
if (document.getElementById("cart-items")) {
    displayCart();
}

// Page commande
let orderForm = document.getElementById("orderForm");
if (orderForm) {
    displayOrder();
    orderForm.addEventListener("submit", confirmOrder);
}
