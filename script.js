// Dados dos produtos
const products = [{
        id: 1,
        name: "Blusa feminina floral",
        price: "R$ 89,90",
        category: "feminino",
        image: "https://static.ecosweb.com.br/public/produtos/moda-feminina/blusa-manga-3-4/blusa-floral-artistico-em-malha-de-viscose_368803_1000_1.webp",
        badge: "Novo",
        rating: 4.5,
        reviews: 42,
        description: "Blusa feminina com estampa floral, feita em algodão e poliéster. Confortável e perfeita para o dia a dia."
    },
    {
        id: 2,
        name: "Camisa masculina social",
        price: "R$ 119,90",
        category: "masculino",
        image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        rating: 4.2,
        reviews: 28,
        description: "Camisa social masculina em algodão egípcio. Ideal para ocasiões formais e trabalho."
    },
    {
        id: 3,
        name: "Tênis esportivo",
        price: "R$ 199,90",
        category: "calcados",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        badge: "Promo",
        rating: 4.8,
        reviews: 67,
        description: "Tênis esportivo com amortecimento de alta performance. Perfeito para corridas e atividades físicas."
    },
    {
        id: 4,
        name: "Bolsa de couro",
        price: "R$ 259,90",
        category: "acessorios",
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        rating: 4.3,
        reviews: 35,
        description: "Bolsa de couro legítimo com acabamento impecável. Espaçosa e elegante para qualquer ocasião."
    },
    {
        id: 5,
        name: "Vestido elegante",
        price: "R$ 179,90",
        category: "feminino",
        image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        rating: 4.7,
        reviews: 53,
        description: "Vestido midi elegante em tecido fluido. Perfeito para eventos especiais e jantares."
    },
    {
        id: 6,
        name: "Jaqueta jeans masculina",
        price: "R$ 219,90",
        category: "masculino",
        image: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcRydaFEUFxAa3VT-3RWRTz-3y8MQu_M0Iiit6Tro0Wca2xnhiNUiJC1oPmnLNKYeCoybOA1zjSM5THnzQ7-CnX3ICnuVBmS3vGt3-O-MTYm3ui8oK86GTYX",
        badge: "Lançamento",
        rating: 4.0,
        reviews: 19,
        description: "Jaqueta jeans clássica com corte moderno. Durável e estilosa para compor diversos looks."
    },
    {
        id: 7,
        name: "Sandália feminina",
        price: "R$ 129,90",
        category: "calcados",
        image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcTg_Chl9g9cGRk2BiY1JqqMrmHj4Cmzm3pj5OE-YcAajzkVmv1CP8oeaUznDtaNVmIOFAvc3WV-iH61pJOxAYwzn8QwkFMzfPpHWXrL0RwpGF51riSBxrcdCQ",
        rating: 4.6,
        reviews: 47,
        description: "Sandália feminina com salto anatômico e tiras delicadas. Conforto e elegância para o verão."
    },
    {
        id: 8,
        name: "Óculos de sol",
        price: "R$ 159,90",
        category: "acessorios",
        image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        rating: 4.4,
        reviews: 31,
        description: "Óculos de sol com proteção UV e armação moderna. Estilo e proteção para seus olhos."
    },
    {
        id: 9,
        name: "Saia plissada",
        price: "R$ 55,90",
        category: "feminino",
        image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcT9m4qNyZhKwYQAz_l4E42jNsq5T1CqIrIFUtM-vsyrN2vUppvkEduOMN3RVm93je6iQiaHfR21mH0sgKXsE03IE5h3wMfv0KsmEo2cztiFoyB5WlKOpmR9",
        rating: 4.1,
        reviews: 24,
        description: "Saia plissada em viscose com cós elástico. Confortável e versátil para diversas ocasiões."
    },
    {
        id: 10,
        name: "Calça jeans masculina",
        price: "R$ 149,90",
        category: "masculino",
        image: "https://images.unsplash.com/photo-1542272604-787c3835535d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        badge: "Destaque",
        rating: 4.0,
        reviews: 18,
        description: "Calça jeans masculina com modelagem slim. Confortável e resistente para o dia a dia."
    },
    {
        id: 11,
        name: "Calça Wide Leg Cargo Cintura Média",
        price: "R$ 169,90",
        category: "feminino",
        image: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcTUTTZCLTIJgDYyUwsYquOYrYWcrSBRZgNbyb7234yOsAaXxQ2r9EoSGpdu5lYHrHwi9wvH40hIgdlLMM8QsUQI919g1BuzB65ilhdw5PGH0NgLtwrVPOVf",
        rating: 4.3,
        reviews: 29,
        description: "Sapatênis casual em couro legítimo. Ideal para looks despojados e confortáveis."
    },
    {
        id: 12,
        name: "Cinto de couro",
        price: "R$ 79,90",
        category: "acessorios",
        image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        rating: 4.7,
        reviews: 56,
        description: "Cinto de couro legítimo com fivela metálica. Acessório essencial para compor seu visual."
    },
    {
        id: 13,
        name: "Blazer feminino",
        price: "R$ 339,99",
        category: "feminino",
        image: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcRzCo0EuAcvTGrLZxTryJ64-a78DYtWDdwYjIqwlHWUV7x7ClfALqQYDb0h37jpA3lWtkJ6y4aXsHYoRyRjJSikfjqj44wX6uA5UShKG2Mm",
        badge: "Elegante",
        rating: 4.9,
        reviews: 72,
        description: "Blazer feminino em linho com corte impecável. Perfeito para looks sofisticados e profissionais."
    },
    {
        id: 14,
        name: "Terno Italiano Slim Masculino",
        price: "R$ 169,90",
        category: "masculino",
        image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcQQ9nMfEcBv-J2Oe_Fgzo9r71hnczHrO0L-2IVUs_Q2Yi1_I6dslKTi9K2x0dx8ToESofV2wRFR9y4Av749uvBQrzVu_aihDBWUgw7VWHhTgv3ClHm_UdDTTEdkaJM8dw&usqp=CAc",
        rating: 4.2,
        reviews: 38,
        description: "Camiseta básica em algodão penteado. Confortável e versátil para o uso diário."
    },
    {
        id: 15,
        name: "Schutz Bota Coturno 240 Lace Couro",
        price: "R$ 239,90",
        category: "calcados",
        image: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcSze2CjQB41gQzg8hG_99q3_hh6p_dr5jMExTpTl1uyZmQsPArzwNOC-IvKeHSzB72U_snthH1KmbKsGa4vapoB_yYD-86-wJtMcbyjR5ANPurw6dNLzb5utus",
        badge: "Tendência",
        rating: 4.6,
        reviews: 44,
        description: "Bota coturno em couro com solado resistente. Estilo urbano e atitude para seu visual."
    },
    {
        id: 16,
        name: "Relógio de pulso",
        price: "R$ 349,90",
        category: "acessorios",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        rating: 4.8,
        reviews: 89,
        description: "Relógio de pulso analógico com pulseira em aço inoxidável. Elegância e precisão para seu dia."
    },
    {
        id: 17,
        name: "Macacão jeans",
        price: "R$ 199,90",
        category: "feminino",
        image: "https://images.unsplash.com/photo-1582418702059-97ebafb35d09?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        rating: 4.5,
        reviews: 51,
        description: "Macacão jeans com modelagem contemporânea. Prático e estiloso para diversas ocasiões."
    },
    {
        id: 18,
        name: "Moletom com capuz",
        price: "R$ 149,90",
        category: "moletom",
        image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        badge: "Conforto",
        rating: 4.7,
        reviews: 63,
        description: "Moletom com capuz em algodão fleece. Conforto e estilo para os dias mais frescos."
    },
    {
        id: 19,
        name: "Conjunto moletom",
        price: "R$ 279,90",
        category: "moletom",
        image: "https://images.unsplash.com/photo-1603400521630-9f2de124b33b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        rating: 4.9,
        reviews: 47,
        description: "Conjunto de moletom com calça e jaqueta. Conforto total e estilo esportivo."
    },
    {
        id: 20,
        name: "Shorts jeans",
        price: "R$ 89,90",
        category: "feminino",
        image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        rating: 4.3,
        reviews: 29,
        description: "Shorts jeans com cintura alta e lavagem moderna. Ideal para looks casuais de verão."
    }
];
// Elementos DOM
const productsContainer = document.getElementById('productsContainer');
const filterButtons = document.querySelectorAll('.filter-btn');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const loginBtn = document.getElementById('loginBtn');
const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('search-btn');
const cartBtn = document.getElementById('cart-btn');
const cartCount = document.querySelector('.cart-count');
const notification = document.getElementById('notification');
const cartModal = document.getElementById('cart-modal');
const overlay = document.getElementById('overlay');
const closeCart = document.getElementById('close-cart');
const cartItems = document.getElementById('cart-items');
const cartTotalPrice = document.getElementById('cart-total-price');
const cartLink = document.getElementById('cart-link');
const selectAllCheckbox = document.getElementById('select-all');
const selectedCount = document.getElementById('selected-count');

// Elementos do carrossel
const carouselSlides = document.querySelector('.carousel-slides');
const carouselDots = document.querySelectorAll('.carousel-dot');
const prevBtn = document.querySelector('.carousel-prev');
const nextBtn = document.querySelector('.carousel-next');

// Modal de produto
const productModal = document.getElementById('product-modal');
const productModalImage = document.getElementById('product-modal-image');
const productModalTitle = document.getElementById('product-modal-title');
const productModalPrice = document.getElementById('product-modal-price');
const productModalDescription = document.getElementById('product-modal-description');
const closeProductModal = document.getElementById('close-product-modal');
const addToCartFromModal = document.getElementById('add-to-cart-modal');

// Carrinho de compras
let cart = [];
let cartItemCount = 0;
let selectedItems = new Set();
let currentProduct = null;

// Função para gerar estrelas de avaliação
function generateStarRating(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    let starsHTML = '';

    // Estrelas cheias
    for (let i = 0; i < fullStars; i++) {
        starsHTML += '<i class="fas fa-star"></i>';
    }

    // Meia estrela
    if (hasHalfStar) {
        starsHTML += '<i class="fas fa-star-half-alt"></i>';
    }

    // Estrelas vazias
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    for (let i = 0; i < emptyStars; i++) {
        starsHTML += '<i class="far fa-star"></i>';
    }

    return starsHTML;
}

// Função para mostrar notificação
function showNotification(message, isError = false) {
    const notification = document.getElementById('notification');
    notification.querySelector('span').textContent = message;

    if (isError) {
        notification.classList.add('removed');
    } else {
        notification.classList.remove('removed');
    }

    notification.classList.add('show');

    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

// Função para atualizar contador do carrinho
function updateCartCount() {
    cartCount.textContent = cartItemCount;

    // Animação no ícone do carrinho
    cartBtn.classList.add('added');
    cartCount.classList.add('added');

    setTimeout(() => {
        cartBtn.classList.remove('added');
        cartCount.classList.remove('added');
    }, 500);
}

// Função para abrir o carrinho
function openCart() {
    cartModal.classList.add('active');
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    updateCartDisplay();
}

// Função para fechar o carrinho
function closeCartModal() {
    cartModal.classList.remove('active');
    overlay.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Função para abrir o modal de produto
function openProductModal(product) {
    currentProduct = product;
    productModalImage.src = product.image;
    productModalTitle.textContent = product.name;
    productModalPrice.textContent = product.price;
    productModalDescription.textContent = product.description;

    productModal.classList.add('active');
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Função para fechar o modal de produto
function closeProductModalFunc() {
    productModal.classList.remove('active');
    overlay.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Função para atualizar a exibição do carrinho
function updateCartDisplay() {
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <p>Seu carrinho está vazio</p>
            </div>
        `;
        cartTotalPrice.textContent = 'R$ 0,00';
        document.querySelector('.cart-select-all').style.display = 'none';
        return;
    }

    let cartHTML = `
        <div class="cart-select-all">
            <label class="select-all-label">
                <input type="checkbox" id="select-all">
                <span class="checkmark"></span>
                Selecionar todos
            </label>
            <span class="selected-count" id="selected-count">0 selecionados</span>
        </div>
    `;

    let total = 0;

    cart.forEach(item => {
        const price = parseFloat(item.price.replace('R$ ', '').replace(',', '.'));
        const itemTotal = price * item.quantity;
        total += itemTotal;
        const isSelected = selectedItems.has(item.id);

        cartHTML += `
            <div class="cart-item ${isSelected ? 'selected' : ''}" data-id="${item.id}">
                <label class="item-select">
                    <input type="checkbox" class="item-checkbox" data-id="${item.id}" ${isSelected ? 'checked' : ''}>
                    <span class="checkmark"></span>
                </label>
                <img src="${item.image}" alt="${item.name}" class="cart-item-img">
                <div class="cart-item-details">
                    <h4 class="cart-item-title">${item.name}</h4>
                    <p class="cart-item-price">${item.price}</p>
                    <div class="cart-item-quantity">
                        <button class="quantity-btn minus" data-id="${item.id}">-</button>
                        <span class="quantity">${item.quantity}</span>
                        <button class="quantity-btn plus" data-id="${item.id}">+</button>
                    </div>
                </div>
                <button class="remove-item" data-id="${item.id}">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
    });

    cartItems.innerHTML = cartHTML;
    cartTotalPrice.textContent = `R$ ${total.toFixed(2).replace('.', ',')}`;
    updateSelectedCount();

    // Adicionar eventos aos botões de quantidade
    document.querySelectorAll('.quantity-btn.minus').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = parseInt(e.target.getAttribute('data-id'));
            decreaseQuantity(id);
        });
    });

    document.querySelectorAll('.quantity-btn.plus').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = parseInt(e.target.getAttribute('data-id'));
            increaseQuantity(id);
        });
    });

    // Adicionar eventos aos botões de remover
    document.querySelectorAll('.remove-item').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = parseInt(e.target.closest('.remove-item').getAttribute('data-id'));
            removeFromCart(id);
        });
    });

    // Adicionar eventos aos checkboxes
    document.querySelectorAll('.item-checkbox').forEach(checkbox => {
        checkbox.addEventListener('change', (e) => {
            const id = parseInt(e.target.getAttribute('data-id'));
            toggleItemSelection(id, e.target.checked);
        });
    });

    // Adicionar evento ao checkbox "Selecionar todos"
    const selectAll = document.getElementById('select-all');
    if (selectAll) {
        selectAll.addEventListener('change', (e) => {
            toggleSelectAll(e.target.checked);
        });

        // Atualizar estado do checkbox "Selecionar todos"
        selectAll.checked = selectedItems.size === cart.length && cart.length > 0;
    }
}

// Função para atualizar a contagem de itens selecionados
function updateSelectedCount() {
    const selectedCountElement = document.getElementById('selected-count');
    if (selectedCountElement) {
        selectedCountElement.textContent = `${selectedItems.size} selecionados`;
    }
}

// Função para selecionar/desselecionar todos os itens
function toggleSelectAll(checked) {
    if (checked) {
        cart.forEach(item => {
            selectedItems.add(item.id);
        });
    } else {
        selectedItems.clear();
    }
    updateCartDisplay();
}

// Função para alternar a seleção de um item
function toggleItemSelection(id, isSelected) {
    if (isSelected) {
        selectedItems.add(id);
    } else {
        selectedItems.delete(id);
    }
    updateSelectedCount();

    // Atualizar estado do checkbox "Selecionar todos"
    const selectAll = document.getElementById('select-all');
    if (selectAll) {
        selectAll.checked = selectedItems.size === cart.length && cart.length > 0;
    }
}

// Função para aumentar a quantidade de um item
function increaseQuantity(productId) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += 1;
        cartItemCount += 1;
        updateCartCount();
        updateCartDisplay();
    }
}

// Função para diminuir a quantidade de um item
function decreaseQuantity(productId) {
    const itemIndex = cart.findIndex(item => item.id === productId);
    if (itemIndex !== -1) {
        if (cart[itemIndex].quantity > 1) {
            cart[itemIndex].quantity -= 1;
            cartItemCount -= 1;
        } else {
            cart.splice(itemIndex, 1);
            cartItemCount -= 1;
            selectedItems.delete(productId);
        }
        updateCartCount();
        updateCartDisplay();
    }
}

// Função para remover item do carrinho
function removeFromCart(productId) {
    const itemIndex = cart.findIndex(item => item.id === productId);
    if (itemIndex !== -1) {
        const itemName = cart[itemIndex].name;
        cartItemCount -= cart[itemIndex].quantity;
        cart.splice(itemIndex, 1);
        selectedItems.delete(productId);
        updateCartCount();

        // Animação de remoção
        const itemElement = document.querySelector(`.cart-item[data-id="${productId}"]`);
        if (itemElement) {
            itemElement.style.opacity = '0';
            itemElement.style.transform = 'translateX(100px)';
            itemElement.style.transition = 'all 0.3s ease';

            setTimeout(() => {
                updateCartDisplay();
                showNotification(`${itemName} removido do carrinho!`, true);
            }, 300);
        } else {
            updateCartDisplay();
            showNotification(`${itemName} removido do carrinho!`, true);
        }
    }
}

// Função para adicionar produto ao carrinho
function addToCart(productId, quantity = 1) {
    const product = products.find(p => p.id === productId);

    if (product) {
        // Verificar se o produto já está no carrinho
        const existingItem = cart.find(item => item.id === productId);

        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            cart.push({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                quantity: quantity
            });
        }

        cartItemCount += quantity;
        updateCartCount();
        showNotification(`${quantity > 1 ? quantity + ' ' : ''}${product.name} adicionado ao carrinho!`);

        // Efeito visual no botão
        const addButton = document.querySelector(`.add-to-cart[data-id="${productId}"]`);
        if (addButton) {
            addButton.classList.add('added');
            addButton.innerHTML = '<i class="fas fa-check"></i> Adicionado';

            setTimeout(() => {
                addButton.classList.remove('added');
                addButton.innerHTML = '<i class="fas fa-shopping-cart"></i> Adicionar ao carrinho';
            }, 2000);
        }
    }
}

// Exibir produtos
function displayProducts(productsArray) {
    productsContainer.innerHTML = '';

    productsArray.forEach(product => {
        const productCard = document.createElement('div');
        productCard.classList.add('product-card');
        productCard.setAttribute('data-category', product.category);

        let badgeHTML = '';
        if (product.badge) {
            badgeHTML = `<span class="product-badge">${product.badge}</span>`;
        }

        productCard.innerHTML = `
            ${badgeHTML}
            <div class="product-image-container">
                <img src="${product.image}" alt="${product.name}" class="product-img">
                <div class="product-overlay">
                    <button class="quick-view" data-id="${product.id}">Visualizar</button>
                </div>
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <div class="product-rating">
                    <div class="product-stars">
                        ${generateStarRating(product.rating)}
                    </div>
                    <span class="product-reviews">(${product.reviews})</span>
                </div>
                <p class="product-price">${product.price}</p>
                <p class="product-category">${product.category}</p>
                <button class="add-to-cart" data-id="${product.id}">
                    <i class="fas fa-shopping-cart"></i> Adicionar ao carrinho
                </button>
            </div>
        `;
        productsContainer.appendChild(productCard);

        // Adicionar evento de clique ao botão de adicionar ao carrinho
        const addButton = productCard.querySelector('.add-to-cart');
        addButton.addEventListener('click', () => {
            addToCart(product.id);
        });

        // Adicionar evento de clique ao botão de visualização
        const viewButton = productCard.querySelector('.quick-view');
        viewButton.addEventListener('click', () => {
            openProductModal(product);
        });

        // Efeito de surgimento
        productCard.style.opacity = '0';
        productCard.style.transform = 'translateY(20px)';
        productCard.style.transition = 'opacity 0.5s ease, transform 0.5s ease';

        setTimeout(() => {
            productCard.style.opacity = '1';
            productCard.style.transform = 'translateY(0)';
        }, 100);
    });
}

// Filtragem de produtos
filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remover classe active de todos os botões
        filterButtons.forEach(btn => btn.classList.remove('active'));

        // Adicionar classe active ao botão clicado
        button.classList.add('active');

        const filter = button.getAttribute('data-filter');

        if (filter === 'all') {
            displayProducts(products);
        } else {
            const filteredProducts = products.filter(product => product.category === filter);
            displayProducts(filteredProducts);
        }
    });
});

// Menu hambúrguer
hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Busca de produtos
searchBtn.addEventListener('click', performSearch);
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        performSearch();
    }
});

function performSearch() {
    const searchTerm = searchInput.value.toLowerCase();

    if (searchTerm.trim() === '') {
        displayProducts(products);
        filterButtons.forEach(btn => {
            if (btn.getAttribute('data-filter') === 'all') {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
        return;
    }

    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(searchTerm) ||
        product.category.toLowerCase().includes(searchTerm) ||
        product.description.toLowerCase().includes(searchTerm)
    );

    displayProducts(filteredProducts);

    // Atualizar botões de filtro
    filterButtons.forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector('[data-filter="all"]').classList.add('active');
}

// Submenu em dispositivos móveis
if (window.innerWidth <= 900) {
    const navItems = document.querySelectorAll('.nav-menu > li');
    navItems.forEach(item => {
        if (item.querySelector('.submenu')) {
            item.addEventListener('click', function(e) {
                if (e.target === this || e.target.parentElement === this) {
                    e.preventDefault();
                    this.classList.toggle('active');
                }
            });
        }
    });
}

// Funcionalidade do carrossel
let currentSlide = 0;

function goToSlide(slideIndex) {
    if (slideIndex < 0) slideIndex = 3;
    if (slideIndex > 3) slideIndex = 0;

    currentSlide = slideIndex;
    carouselSlides.style.transform = `translateX(-${currentSlide * 25}%)`;

    // Atualizar dots
    carouselDots.forEach(dot => dot.classList.remove('active'));
    carouselDots[currentSlide].classList.add('active');
}

// Event listeners para navegação do carrossel
prevBtn.addEventListener('click', () => goToSlide(currentSlide - 1));
nextBtn.addEventListener('click', () => goToSlide(currentSlide + 1));

// Event listeners para dots do carrossel
carouselDots.forEach(dot => {
    dot.addEventListener('click', () => {
        const slideIndex = parseInt(dot.getAttribute('data-slide'));
        goToSlide(slideIndex);
    });
});

// Auto-play do carrossel
let carouselInterval = setInterval(() => {
    goToSlide(currentSlide + 1);
}, 5000);

// Pausar auto-play ao passar o mouse sobre o carrossel
const carousel = document.querySelector('.hero-carousel');
carousel.addEventListener('mouseenter', () => {
    clearInterval(carouselInterval);
});

// Retomar auto-play ao remover o mouse do carrossel
carousel.addEventListener('mouseleave', () => {
    carouselInterval = setInterval(() => {
        goToSlide(currentSlide + 1);
    }, 5000);
});

// Event listeners para o carrinho
cartBtn.addEventListener('click', openCart);
cartLink.addEventListener('click', (e) => {
    e.preventDefault();
    openCart();
});
closeCart.addEventListener('click', closeCartModal);
overlay.addEventListener('click', () => {
    closeCartModal();
    closeProductModalFunc();
});

// Event listeners para o modal de produto
closeProductModal.addEventListener('click', closeProductModalFunc);
addToCartFromModal.addEventListener('click', () => {
    if (currentProduct) {
        addToCart(currentProduct.id, 1);
        closeProductModalFunc();
    }
});

// Efeitos especiais adicionais
document.addEventListener('DOMContentLoaded', function() {
    // Efeito de surgimento nos produtos
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';

        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 100 + (index * 100));
    });

    // Efeito de flutuação nos botões de categoria
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('mouseenter', () => {
            btn.style.transform = 'translateY(-3px)';
        });

        btn.addEventListener('mouseleave', () => {
            btn.style.transform = 'translateY(0)';
        });
    });

    // Efeito de parallax no carrossel
    const carouselSlides = document.querySelectorAll('.carousel-slide');
    carousel.addEventListener('mousemove', (e) => {
        const x = e.clientX / window.innerWidth;
        const y = e.clientY / window.innerHeight;

        carouselSlides.forEach(slide => {
            slide.style.transform = `translate(${x * 10}px, ${y * 10}px)`;
        });
    });
});

// Inicializar a exibição de produtos
displayProducts(products);

// Inicializar o carrossel
goToSlide(0);