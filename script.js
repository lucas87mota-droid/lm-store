// Base de dados dos produtos
// BASE DE DADOS: lista (array) de objetos, um por produto.
// Campos: id (único), name, desc, price (número), category (usada nos filtros) e img (URL ou caminho da imagem).
const products = [
    { id: 1, name: "iPhone 15 Pro", desc: "O smartphone definitivo com chip A17 Bionic, câmera tripla de 48MP ProRes e design em titânio.", price: 8990.00, category: "smartphone", img: "https://images.unsplash.com/photo-1710023038502-ba80a70a9f53?q=80&w=464&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" },
    { id: 2, name: "Buds Pro", desc: "Áudio imersivo com cancelamento de ruído ativo adaptativo e até 30h de bateria.", price: 1990.00, category: "audio", img: "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" },
    { id: 3, name: "Book Air M2", desc: "Ultrafino e potente. Chip M2, 16GB de RAM unificada e tela Liquid Retina de 13.6 polegadas.", price: 12990.00, category: "notebook", img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" },
    { id: 4, name: "Watch X", desc: "Monitoramento avançado de saúde, GPS de precisão e tela always-on retrátil.", price: 2490.00, category: "vestivel", img: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" },
    { id: 5, name: "Mouse 2", desc: "Ergonomia perfeita, rolagem silenciosa e conectividade multi-dispositivos.", price: 790.00, category: "acessorio", img: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" },
    { id: 6, name: "Cam 4K", desc: "Segurança inteligente para sua casa com visão noturna colorida e detecção facial.", price: 3490.00, category: "casa", img: "https://images.unsplash.com/photo-1558002038-1055907df827?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" },
    { id: 7, name: "Samsung S26", desc: "Celular Samsung Galaxy S26 5G, 256GB RAM, Galaxy AI, Câmera Tripla de 50+12+10, Tela de 6.3 Azul.", price: 3998.00, category: "smartphone", img: "https://images.unsplash.com/photo-1772182098948-68e2818e9293?q=80&w=1032&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" },
    { id: 8, name: "JBL", desc: "JBL, Fone de Ouvido On ear, Tune 520BT - Preto", price: 289.00, category: "audio", img: "https://images.unsplash.com/photo-1630307186909-ba2785e4b5c8?q=80&w=327&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" },
    { id: 9, name: "Notebook Lenovo", desc: "Notebook Lenovo Ideapad Slim 3 15iwc11 Intel Core 5 320 16gb 512gb Ssd Windows 11 Home", price: 4990.00, category: "notebook", img: "https://images.unsplash.com/photo-1763162410742-1d0097cea556?q=80&w=917&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" },
    { id: 10, name: "Huawei Watch", desc: "Smartwatch Huawei Watch D2 48mm com Monitor de Pressão Arterial e GPS Preto.", price: 3799.00, category: "vestivel", img: "https://images.unsplash.com/photo-1752327923981-de983ef0d624?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" },
    { id: 11, name: "Mouse logi", desc: "Mouse Sem Fios logi Óptico De 2,4 Ghz Cor Preto", price: 149.00, category: "acessorio", img: "https://images.unsplash.com/photo-1762180463317-b5e7886b38c1?q=80&w=1031&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" },
    { id: 12, name: "Notebook Dell", desc: "Notebook Dell Xps 13 9350 Ultra 7 32gb 1tb 13,4.", price: 9490.00, category: "notebook", img: "https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?q=80&w=1032&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" },
    { id: 13, name: "Samsung Galaxy A07", desc: "Celular Samsung Galaxy A07 128gb, 4gb, Câmera 50mp, Tela 6.7 , Proteção Ip54, Processador 6nm - Violeta", price: 790.00, category: "smartphone", img:"IMG/D_NQ_NP_2X_765861-MLA95532186080_102025-F.webp" },
    { id: 14, name: "Hotwav A17 Pro Max", desc: "Hotwav A17 Pro Max Celular 4G 3GB+128GB, Tela 6,75 HD+, Câmera 13MP, Bateria 5160mAh, Android 15 Laranja", price: 990.00, category: "smartphone", img: "IMG/D_NQ_NP_2X_744252-MLA121010441804_112026-F.webp" },
    { id: 15, name: "Xiaomi Poco C81 Pro", desc: "Celular Xiaomi Poco C81 Pro 128gb 4gb Ram 120hz 4g Global", price: 1390.00, category: "smartphone", img: "IMG/D_NQ_NP_2X_878120-MLB119930461446_112026-F-celular-xiaomi-poco-c81-pro-128gb-4gb-ram-120hz-4g-global.webp" },
    { id: 16, name: "MacBook Air", desc: "MacBook Air de 15 polegadas: Chip M5, CPU de 10 núcleos, GPU de 10 núcleos, Neural Engine de 24 núcleos, 1TB - Meia noite - Distribuidor Autorizado", price: 19642.00, category: "notebook", img: "IMG/D_NQ_NP_2X_896346-MLA108121578839_032026-F.webp" },
    { id: 17, name: "Notebook Positivo Vision C14", desc: "Notebook Positivo Vision C14 Lumina BAR Celeron 4GB RAM 128GB eMMC Windows 11 Tela 14 Polegadas HD Antirreflexo Tecla Link - Cinza", price: 1990.00, category: "notebook", img: "IMG/D_NQ_NP_2X_930276-MLA122794182583_112026-F.webp" },
    { id: 18, name: "Notebook Gamer Acer Nitro V 15", desc: "Notebook Gamer Acer Nitro V 15 com Placa NVIDIA GeForce RTX 4050 6GB Processador Intel Core i7 13ª Geração 8GB RAM DDR5 Armazenamento 512GB SSD Tela 15.6 Full HD 165Hz IPS Linux ANV15-52-778T", price: 6294.00, category: "notebook", img: "IMG/D_NQ_NP_2X_925980-MLA118254320859_092026-F.webp" },
    { id: 19, name: "Fone De Ouvido Jskj Ler-S730", desc: "Fone De Ouvido Sem Fio Bluetooth 5.4 Esportivo Jskj Ler-S730 Com Microfone E Gancho Para Corrida E Academia Com Cancelamento De Ruído E Led", price: 78.90, category: "audio", img: "IMG/D_NQ_NP_2X_931377-MLA120860406301_112026-F.webp" },
    { id: 20, name: "Fone De Ouvido Inova Tws", desc: "Fone De Ouvido Sem Fio Bluetooth 5.4 Inova Tws Com Microfone", price: 55.90, category: "audio", img: "IMG/D_NQ_NP_2X_724765-MLB120480792752_112026-F-fone-de-ouvido-sem-fio-bluetooth-54-inova-tws-com-microfone.webp" },
    { id: 21, name: "Caixa De Som Boombox Aiwa AWS-BBS-01-B", desc: "Caixa De Som Boombox Aiwa AWS-BBS-01-B 200w IP66 30hs De Bateria", price: 1590.90, category: "audio", img: "IMG/D_NQ_NP_2X_864411-MLA99591392870_122025-F.webp" },
    { id: 22, name: "Smartwatch Garmin Venu 3s", desc: "Smartwatch Garmin Venu 3s branco com pulseira de silicone GPS display 41mm", price: 3099.00, category: "vestivel", img: "IMG/D_NQ_NP_2X_886706-MLA94939790100_102025-F.webp" },
    { id: 23, name: "Smartwatch Garmin Forerunner 265s", desc: "Smartwatch Garmin Forerunner 265s Sport Branco, Tela 1.1, Caixa 42mm, Pulseira Silicone, GPS, Bluetooth, NFC", price: 3199.00, category: "vestivel", img: "IMG/D_NQ_NP_2X_793588-MLA99946856349_112025-F.webp" },
    { id: 24, name: "Relógio Garmin Forerunner 165", desc: "Relógio Garmin Forerunner 165 43MM Basic Amoled Preto", price: 3699.00, category: "vestivel", img: "IMG/D_NQ_NP_2X_788952-MLA82149327196_022025-F.webp" },
    { id: 25, name: "Teclado Mecânico Ajazz Nk61", desc: "Teclado Mecânico Ajazz Nk61 60% Rgb Com Fio", price: 149.00, category: "acessorio", img: "IMG/D_NQ_NP_2X_610802-CBT115376223215_072026-F-teclado-mecanico-ajazz-nk61-60-rgb-com-fio.webp" },
    { id: 26, name: "Teclado Magnetico Ajazz Ak680", desc: "Teclado Magnetico Ajazz Ak680 V2 65% Rgb 8k Gaming", price: 249.00, category: "acessorio", img: "IMG/D_NQ_NP_2X_666500-MLB118950712590_112026-F-teclado-magnetico-ajazz-ak680-v2-65-rgb-8k-gaming.webp" },
    { id: 27, name: "Mouse Pad Gamer", desc: "Mouse Pad Gamer Grande Preto Liso Sem Estampa Costurada", price: 49.00, category: "acessorio", img: "IMG/D_NQ_NP_2X_693256-MLB112335142889_052026-F-mouse-pad-gamer-grande-preto-liso-sem-estampa-costurada.webp" },
    { id: 28, name: "Interruptor Inteligente Smart Zigbee 3", desc: "Interruptor Inteligente Smart Zigbee 3 Botões Touch Preto Bivolt 4x2 Automação Casa Neo", price: 49.00, category: "casa", img: "IMG/D_NQ_NP_2X_988718-MLA112681082979_062026-F.webp" },
    { id: 29, name: "Amazon Echo Dot 5ª Geração", desc: "Amazon Echo Dot 5ª Geração Smart Speaker com Alexa Cor Preto Charcoal", price: 549.00, category: "casa", img: "IMG/D_NQ_NP_2X_628646-MLA116780290226_092026-F.webp" },
    { id: 30, name: "Aspirador Robô Ropvacnic S1", desc: "Aspirador Robô Ropvacnic S1 Com Wi-fi, Varre E Passa Pano Para Casa Inteligente Preto", price: 649.00, category: "casa", img: "IMG/D_NQ_NP_2X_834429-MLA114060625300_072026-F.webp" },
    { id: 31, name: "Câmera Inteligente IM7+3MP", desc: "Câmera Inteligente IM7+3MP de Resolução Intelbras", price: 49.00, category: "casa", img: "IMG/D_NQ_NP_2X_892568-MLA99939109103_112025-F.webp" },

];

// Carrinho de compras na memória: lista de produtos com a quantidade (qty).
let cart = [];
// Guarda o temporizador (setInterval) do PIX para poder cancelá-lo depois.
let pixInterval; 

// ============================ AUTENTICAÇÃO ============================
// Alterna entre as abas 'Entrar' e 'Cadastrar' mostrando um formulário e escondendo o outro.
function showAuthTab(tab) {
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    const tabLogin = document.getElementById('tab-login');
    const tabRegister = document.getElementById('tab-register');

    if(tab === 'login') {
        loginForm.style.display = 'block';
        registerForm.style.display = 'none';
        tabLogin.classList.add('active');
        tabRegister.classList.remove('active');
    } else {
        loginForm.style.display = 'none';
        registerForm.style.display = 'block';
        tabLogin.classList.remove('active');
        tabRegister.classList.add('active');
    }
}

// Cadastro: lê os campos, salva o usuário no localStorage (do navegador) e já deixa logado.
// Obs.: é uma simulação — não há servidor e a senha fica salva sem criptografia.
function registerUser(event) {
    event.preventDefault();
    const name = document.getElementById('reg-name').value;
    const email = document.getElementById('reg-email').value;
    const cpf = document.getElementById('reg-cpf').value;
    const address = document.getElementById('reg-address').value;
    const pass = document.getElementById('reg-pass').value;

    // Monta o objeto do usuário e grava nas chaves do localStorage (dados + flag de 'logado').
    const user = { name, email, cpf, address, pass };
    localStorage.setItem('lm_store_user', JSON.stringify(user));
    localStorage.setItem('lm_store_logged_in', 'true');

    // ============================ MÁSCARAS DE CARTÃO ============================
// Máscaras dos campos de cartão (número, validade, CVV, nome) por classes CSS.
// Obs.: no código original esta função está declarada DENTRO de registerUser e é chamada logo abaixo.
function setupCardMasks() {
    // Número do cartão: aceita só números e separa de 4 em 4
    document.querySelectorAll('.card-number').forEach(input => {
        input.addEventListener('input', (e) => {
            let v = e.target.value.replace(/\D/g, ''); // Remove tudo que não for dígito
            v = v.replace(/(\d{4})(?=\d)/g, '$1 ');   // Adiciona espaço a cada 4 números
            e.target.value = v.substring(0, 19);
        });
    });

    // Validade: aceita só números e coloca a barra (MM/AA)
    document.querySelectorAll('.card-expiry').forEach(input => {
        input.addEventListener('input', (e) => {
            let v = e.target.value.replace(/\D/g, '');
            if (v.length >= 3) {
                v = v.substring(0, 2) + '/' + v.substring(2, 4);
            }
            e.target.value = v;
        });
    });

    // CVV: aceita apenas 3 ou 4 números
    document.querySelectorAll('.card-cvv').forEach(input => {
        input.addEventListener('input', (e) => {
            e.target.value = e.target.value.replace(/\D/g, '').substring(0, 4);
        });
    });

    // Nome no cartão: aceita apenas letras e espaços (bloqueia números)
    document.querySelectorAll('.card-name').forEach(input => {
        input.addEventListener('input', (e) => {
            e.target.value = e.target.value.replace(/[^a-zA-ZÀ-ÿ\s]/g, '');
        });
    });
}

// Executa a configuração das máscaras.
setupCardMasks();

    // Atualiza o cabeçalho (mostra o nome do usuário), volta à Home e avisa que o cadastro deu certo.
    updateAuthUI();
    showSection('home');
    alert('Cadastro realizado com sucesso! Você já está logado.');
    return false;
}

// Login: compara e-mail e senha digitados com o usuário salvo; se bater, marca como logado.
function loginUser(event) {
    event.preventDefault();
    const email = document.getElementById('login-email').value;
    const pass = document.getElementById('login-pass').value;
    const storedUser = JSON.parse(localStorage.getItem('lm_store_user'));

    if(storedUser && storedUser.email === email && storedUser.pass === pass) {
        localStorage.setItem('lm_store_logged_in', 'true');
        updateAuthUI();
        showSection('home');
        alert('Login bem-sucedido! Bem-vindo de volta.');
    } else {
        alert('E-mail ou senha incorretos. (Dica: cadastre-se primeiro na aba Cadastrar)');
    }
    return false;
}

// Logout: remove a marca de 'logado' e volta para a Home.
function logoutUser() {
    localStorage.removeItem('lm_store_logged_in');
    updateAuthUI();
    showSection('home');
    alert('Você saiu da sua conta.');
}

// Atualiza o cabeçalho conforme o estado: logado → 'Olá, Nome' + Sair; deslogado → botão Entrar.
function updateAuthUI() {
    const isLoggedIn = localStorage.getItem('lm_store_logged_in') === 'true';
    const user = JSON.parse(localStorage.getItem('lm_store_user'));
    const btnEntrar = document.getElementById('btn-entrar');
    const userInfo = document.getElementById('user-info');
    const userNameSpan = document.getElementById('user-name');

    if(isLoggedIn && user) {
        btnEntrar.style.display = 'none';
        userInfo.style.display = 'flex';
        userNameSpan.innerText = `Olá, ${user.name.split(' ')[0]}`;
    } else {
        btnEntrar.style.display = 'block';
        userInfo.style.display = 'none';
    }
}

// ============================ NAVEGAÇÃO ============================
// NAVEGAÇÃO (SPA): esconde todas as seções, mostra a escolhida e chama a função que a preenche
// (produtos, home, carrinho ou checkout). Depois rola a página para o topo.
function showSection(sectionId) {
    document.querySelectorAll('.section').forEach(sec => sec.classList.remove('active'));
    document.getElementById(sectionId).classList.add('active');
    
    if(sectionId === 'produtos') renderProducts('all');
    if(sectionId === 'home') renderHomeProducts();
    if(sectionId === 'carrinho') renderCart();
    if(sectionId === 'checkout') fillCheckoutData();
    
    window.scrollTo(0, 0);
}

// Se o usuário está logado, preenche automaticamente os dados do checkout com os do cadastro.
function fillCheckoutData() {
    const isLoggedIn = localStorage.getItem('lm_store_logged_in') === 'true';
    const user = JSON.parse(localStorage.getItem('lm_store_user'));

    if(isLoggedIn && user) {
        document.getElementById('checkout-name').value = user.name;
        document.getElementById('checkout-email').value = user.email;
        document.getElementById('checkout-cpf').value = user.cpf;
        document.getElementById('checkout-address').value = user.address;
    }
}

// ============================ PRODUTOS ============================
// Mostra os 5 primeiros produtos na vitrine da Home.
function renderHomeProducts() {
    const productList = document.getElementById('home-product-list');
    productList.innerHTML = '';
    const homeProducts = products.slice(0, 5);
    homeProducts.forEach(product => productList.appendChild(createProductCard(product)));
}

// Mostra os produtos (todos ou filtrados por categoria) e destaca em azul o botão do filtro ativo.
function renderProducts(category) {
    const productList = document.getElementById('product-list');
    productList.innerHTML = '';
    
    const filtered = category === 'all' ? products : products.filter(p => p.category === category);
    filtered.forEach(product => productList.appendChild(createProductCard(product)));

    // LÓGICA CORRIGIDA PARA PINTAR O BOTÃO DE AZUL
    document.querySelectorAll('.filters button').forEach(btn => {
        btn.classList.remove('active-cat'); // Primeiro remove o azul de todos
        // Depois coloca o azul apenas no botão que tem a categoria correspondente
        if (btn.getAttribute('onclick').includes(`'${category}'`)) {
            btn.classList.add('active-cat');
        }
    });
}

// Cria o HTML do card de um produto (imagem, categoria, nome, preço e botões de carrinho/comprar).
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
        <div class="img-wrapper" onclick="viewProduct(${product.id})" style="cursor: pointer;">
            <img src="${product.img}" alt="${product.name}">
        </div>
        <div class="info">
            <span class="cat-label">${product.category.charAt(0).toUpperCase() + product.category.slice(1)}</span>
            <h3 onclick="viewProduct(${product.id})" style="cursor: pointer;">${product.name}</h3>
            <p class="price">R$ ${product.price.toFixed(2).replace('.', ',')}</p>
            <p class="free-ship">Frete grátis</p>
            <div class="btn-group">
                <button onclick="addToCart(${product.id})" class="btn-cart" title="Adicionar ao carrinho">🛒+</button>
                <button onclick="buyNow(${product.id})" class="btn-buy">Comprar Agora</button>
            </div>
        </div>
    `;
    return card;
}

// Atalho chamado pelos botões de filtro.
function filterCategory(category) { renderProducts(category); }

// Busca: filtra por nome ou categoria conforme digitado e abre a seção de produtos se necessário.
function searchProducts() {
    const term = document.getElementById('search-input').value.toLowerCase();
    const productList = document.getElementById('product-list');
    productList.innerHTML = '';
    
    // Se vazio, mostra todos
    if(term === '') {
        renderProducts('all');
        return;
    }

    const filtered = products.filter(p => p.name.toLowerCase().includes(term) || p.category.toLowerCase().includes(term));
    filtered.forEach(product => productList.appendChild(createProductCard(product)));
    
    // Ativa a seção de produtos se não estiver visível
    if(!document.getElementById('produtos').classList.contains('active')) {
        showSection('produtos');
    }
    
    document.querySelectorAll('.filters button').forEach(btn => btn.classList.remove('active-cat'));
    const allBtn = document.querySelector('.filters button');
    if(allBtn) allBtn.classList.add('active-cat');
}

// Monta a página de detalhes do produto escolhido e a exibe.
function viewProduct(id) {
    const product = products.find(p => p.id === id);
    const container = document.getElementById('product-detail');
    container.innerHTML = `
        <img src="${product.img}" alt="${product.name}" class="detail-img">
        <div class="info">
            <span style="color:#999; font-size:0.85rem;">${product.category.charAt(0).toUpperCase() + product.category.slice(1)}</span>
            <h2>${product.name}</h2>
            <p class="price">R$ ${product.price.toFixed(2).replace('.', ',')}</p>
            <p style="color:#00a650; font-size:0.9rem; margin-bottom:15px;">Frete grátis</p>
            <p class="desc">${product.desc}</p>
            <div class="detail-actions">
                <button onclick="addToCart(${product.id})" class="btn-primary">Adicionar ao Carrinho</button>
                <button onclick="showSection('produtos')" class="btn-back">Voltar</button>
            </div>
        </div>
    `;
    showSection('detalhes');
}

// 'Comprar Agora': adiciona ao carrinho sem alerta e vai direto ao checkout.
function buyNow(id) { 
    addToCart(id, false); // O "false" evita o alerta antes de abrir o pagamento
    showSection('checkout'); 
}

// ============================ CARRINHO ============================
// Adiciona ao carrinho: se o produto já existe soma 1 na quantidade; senão insere com qty = 1. Salva e atualiza o contador.
function addToCart(id, showAlert = true) {
    const product = products.find(p => p.id === id);
    const cartItem = cart.find(item => item.id === id);
    if(cartItem) { cartItem.qty++; } else { cart.push({ ...product, qty: 1 }); }
    saveCart();
    updateCartCount();
    if(showAlert) {
        alert('Produto adicionado ao carrinho!');
    }
}

// Atualiza o número exibido ao lado de 'Carrinho' (soma das quantidades).
function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.qty, 0);
    document.getElementById('cart-count').innerText = count;
}

// Desenha os itens do carrinho (ou a mensagem de carrinho vazio) e recalcula o total.
function renderCart() {
    const cartItemsDiv = document.getElementById('cart-items');
    const cartEmptyDiv = document.getElementById('cart-empty');
    const cartSummary = document.querySelector('.cart-summary');
    cartItemsDiv.innerHTML = '';
    
    if(cart.length === 0) {
        cartEmptyDiv.style.display = 'block';
        cartSummary.style.display = 'none';
        return;
    }
    cartEmptyDiv.style.display = 'none';
    cartSummary.style.display = 'block';
    
    cart.forEach(item => {
        const div = document.createElement('div');
        div.className = 'cart-item';
        div.innerHTML = `
            <img src="${item.img}" alt="${item.name}">
            <div class="details">
                <h4>${item.name}</h4>
                <p>R$ ${item.price.toFixed(2).replace('.', ',')}</p>
            </div>
            <div class="actions">
                <button onclick="changeQty(${item.id}, 'dec')">-</button>
                <span>${item.qty}</span>
                <button onclick="changeQty(${item.id}, 'inc')">+</button>
                <button onclick="removeFromCart(${item.id})" class="remove-btn">Remover</button>
            </div>
        `;
        cartItemsDiv.appendChild(div);
    });
    calculateTotal();
}

// Aumenta (+) ou diminui (-) a quantidade de um item; se chegar a zero, remove.
function changeQty(id, action) {
    let item = cart.find(i => i.id === id);
    if(action === 'inc') item.qty++;
    if(action === 'dec') {
        item.qty--;
        if(item.qty <= 0) { removeFromCart(id); return; }
    }
    saveCart();
    renderCart();
    updateCartCount();
}

// Remove um item do carrinho.
function removeFromCart(id) {
    cart = cart.filter(i => i.id !== id);
    saveCart();
    renderCart();
    updateCartCount();
}

// Calcula o total (preço × quantidade de cada item) e mostra formatado com vírgula.
function calculateTotal() {
    const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    document.getElementById('cart-total').innerText = total.toFixed(2).replace('.', ',');
}

// Persistência: saveCart grava o carrinho no localStorage; loadCart o recupera ao abrir a loja.
function saveCart() { localStorage.setItem('lm_store_cart', JSON.stringify(cart)); }
function loadCart() {
    const storedCart = localStorage.getItem('lm_store_cart');
    if(storedCart) { cart = JSON.parse(storedCart); updateCartCount(); }
}

// ============================ CHECKOUT ============================
// Liga/desliga o atributo 'required' dos campos de um bloco (evita que campos escondidos bloqueiem o envio).
function toggleRequired(container, isRequired) {
    const inputs = container.querySelectorAll('input, select');
    inputs.forEach(input => isRequired ? input.setAttribute('required', '') : input.removeAttribute('required'));
}

// Troca a forma de pagamento: mostra só os campos do tipo escolhido, ajusta os 'required' e gera o QR Code no PIX.
function togglePayment(type) {
    document.getElementById('debito-fields').style.display = 'none';
    document.getElementById('credito-fields').style.display = 'none';
    document.getElementById('pix-fields').style.display = 'none';
    toggleRequired(document.getElementById('debito-fields'), false);
    toggleRequired(document.getElementById('credito-fields'), false);

    const activeField = document.getElementById(type + '-fields');
    activeField.style.display = 'block';
    if(type !== 'pix') {
        toggleRequired(activeField, true);
    } else {
        generatePixQRCode(); // Gera o QR Code ao marcar PIX
    }

    if(pixInterval) clearInterval(pixInterval);
    document.getElementById('pix-timer-area').style.display = 'none';
    document.getElementById('submit-order-btn').style.display = 'block';
}

// Gera o código PIX simulado com o valor total e cria a imagem do QR Code por uma API pública.
function generatePixQRCode() {
    const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0).toFixed(2);
    const pixCode = `00020126580014BR.GOV.BCB.PIX0136SIMULACAO-LMSTORE-R$${total}`;

    const qrImg = document.getElementById('pix-qr-img');
    const codeInput = document.querySelector('#pix-fields input');

    if (codeInput) codeInput.value = pixCode;
    if (qrImg) {
        qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(pixCode)}`;
    }
}

// Envia o pedido: no PIX inicia o cronômetro de espera; nos cartões simula 3s de processamento e abre a confirmação.
function finalizeOrder(event) {
    event.preventDefault();
    const paymentMethod = document.querySelector('input[name="payment"]:checked').value;

    if(paymentMethod === 'pix') {
        document.getElementById('submit-order-btn').style.display = 'none';
        document.getElementById('pix-timer-area').style.display = 'block';
        startPixTimer();
    } else {
        showProcessingOverlay("Processando pagamento...");
        setTimeout(() => {
            hideProcessingOverlay();
            showOrderSummary(paymentMethod); 
            showSection('confirmacao');
        }, 3000);
    }
    return false;
}

// Tempo (em segundos) que o cliente tem para pagar o PIX.
let timeLeft = 30;
// Cronômetro regressivo do PIX; se zerar, avisa que expirou e reinicia a loja.
function startPixTimer() {
    timeLeft = 30;
    const timerEl = document.getElementById('timer-count');
    if(pixInterval) clearInterval(pixInterval);
    pixInterval = setInterval(() => {
        timeLeft--;
        timerEl.innerText = `00:${timeLeft < 10 ? '0' + timeLeft : timeLeft}`;
        if (timeLeft <= 0) {
            clearInterval(pixInterval);
            alert('Tempo expirado. Inicie novamente.');
            resetShop();
        }
    }, 1000);
}

// Botão 'Já fiz o pagamento': para o cronômetro, simula a confirmação (2s) e mostra o resumo.
function confirmPixPayment() {
    clearInterval(pixInterval);
    showProcessingOverlay("Confirmando PIX...");
    setTimeout(() => {
        hideProcessingOverlay();
        showOrderSummary('pix'); 
        showSection('confirmacao');
    }, 2000);
}

// Mostra / esconde a tela de 'Processando...' com o spinner.
function showProcessingOverlay(text) {
    document.getElementById('processing-text').innerText = text;
    document.getElementById('processing-overlay').style.display = 'flex';
}
function hideProcessingOverlay() { document.getElementById('processing-overlay').style.display = 'none'; }

// ============================ RESUMO ============================
// Preenche a tela de confirmação: nome, número do pedido aleatório, forma de pagamento, itens e total.
function showOrderSummary(paymentMethod) {
    const fullName = document.getElementById('checkout-name').value;
    const firstName = fullName.split(' ')[0];
    const methodNames = { 'debito': 'Cartão de Débito', 'credito': 'Cartão de Crédito', 'pix': 'PIX' };

    document.getElementById('success-message').innerHTML = `Parabéns, <strong>${firstName}</strong>! Pedido confirmado.`;
    document.getElementById('order-id').innerText = `#LM-${Math.floor(1000 + Math.random() * 9000)}`;
    document.getElementById('order-payment-method').innerText = `Pago via: ${methodNames[paymentMethod]}`;

    const itemsList = document.getElementById('order-items-list');
    itemsList.innerHTML = '';
    cart.forEach(item => {
        const row = document.createElement('div');
        row.className = 'order-item-row';
        row.innerHTML = `<span>${item.qty}x ${item.name}</span><span>R$ ${(item.price * item.qty).toFixed(2).replace('.', ',')}</span>`;
        itemsList.appendChild(row);
    });

    const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    document.getElementById('order-total-value').innerText = `R$ ${total.toFixed(2).replace('.', ',')}`;
}

// ============================ INIT ============================
// Reinicia a loja após a compra: esvazia o carrinho, limpa o formulário, volta ao pagamento padrão e à Home.
function resetShop() {
    cart = [];
    saveCart();
    updateCartCount();
    document.getElementById('checkout-form').reset();
    togglePayment('debito');
    if(pixInterval) clearInterval(pixInterval);
    showSection('home');
}

// INICIALIZAÇÃO: ao abrir a página atualiza o login, define o pagamento padrão, carrega o carrinho salvo e mostra a Home.
updateAuthUI();
togglePayment('debito');
loadCart();
showSection('home');