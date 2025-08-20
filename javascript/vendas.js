// Configuração do Firebase
const firebaseConfig = {
    apiKey: "AIzaSyAKTwMCe5sUPoZz5jwSYV1WiNmGjGxNxY8",
    authDomain: "tcciwill.firebaseapp.com",
    projectId: "tcciwill",
    storageBucket: "tcciwill.appspot.com",
    messagingSenderId: "35460029082",
    appId: "1:35460029082:web:90ae52ac65ff355d8f9d23"
};

// Inicializa o Firebase
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore(); // Inicializa o Firestore

// --- SEÇÃO DE AUTENTICAÇÃO E LOGOUT ---

const logout = () => {
    auth.signOut().then(() => {
        window.location.href = "index.html";
    });
};

document.getElementById("logoutBtnNav").addEventListener("click", logout);
document.getElementById("logoutBtnDropdown").addEventListener("click", logout);

auth.onAuthStateChanged((user) => {
    if (!user) {
        window.location.href = "login.html";
    } else {
        console.log("Usuário autenticado:", user.displayName || user.email);
    }
});

// --- SEÇÃO DE CARREGAMENTO DE PRODUTOS E LÓGICA DO MODAL ---

document.addEventListener('DOMContentLoaded', () => {
    const productGrid = document.getElementById('productGrid');
    const loader = document.getElementById('loader');
    const modal = document.getElementById('productModal');
    const modalBody = document.getElementById('modalBody');
    const modalLoader = document.getElementById('modalLoader');
    const modalCloseBtn = document.getElementById('modalCloseBtn');
    let products = []; // Armazena os produtos carregados

    // Função para buscar dados do vendedor no Firestore
    const getSellerData = async (sellerId) => {
        if (!sellerId) {
            console.warn("ID do vendedor não fornecido para busca no Firestore.");
            return null;
        }
        try {
            const userDoc = await db.collection("vendedores").doc(sellerId).get();
            if (userDoc.exists) {
                return userDoc.data();
            }
            console.warn("Documento do vendedor não encontrado no Firestore para o ID:", sellerId);
            return null;
        } catch (error) {
            console.error("Erro ao buscar dados do vendedor:", error);
            return null;
        }
    };

    // Função para mostrar o modal com os detalhes
    const showProductModal = async (productId) => {
        modal.classList.add('show');
        modalLoader.style.display = 'flex';
        modalBody.innerHTML = ''; // Limpa conteúdo anterior
        modalBody.appendChild(modalLoader);

        const product = products.find(p => p.id === productId);
        if (!product) {
            console.error("Produto não encontrado no array local com o ID:", productId);
            modalBody.innerHTML = '<p>Erro: produto não encontrado.</p>';
            return;
        }

        // Busca os dados do vendedor. A chave 'vendedorId' DEVE existir no seu objeto de produto.
        const seller = await getSellerData(product.vendedorId);

        const imageUrl = product.imagem || 'https://via.placeholder.com/400x250?text=Sem+Imagem';
        const precoFormatado = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(product.preco);

        let sellerHtml;

        if (seller) {
            sellerHtml = `
            <div class="modal-seller-info">
                <h3>Informações de Contato</h3>
                <div class="seller-detail">
                    <i class="fas fa-user"></i>
                    <span>${seller.nome || 'Nome não informado'}</span>
                </div>
                <div class="seller-detail">
                    <i class="fas fa-users"></i>
                    <span>${seller.turma || 'Turma não informada'}</span>
                </div>
                <div class="seller-detail">
                    <i class="fas fa-envelope"></i>
                    <span>${seller.email || 'Email não informado'}</span>
                </div>
                <div class="seller-detail">
                    <i class="fas fa-phone"></i>
                    <span>${seller.telefone || 'Telefone não informado'}</span>
                </div>
            </div>`;
        } else {
             sellerHtml = `
            <div class="modal-seller-info">
                <h3>Informações de Contato</h3>
                <div class="seller-detail">
                    <i class="fas fa-user"></i>
                    <span>Vendedor não encontrado ou informações indisponíveis.</span>
                </div>
            </div>`;
        }
        
        modalLoader.style.display = 'none';
        modalBody.innerHTML = `
            <img src="${imageUrl}" alt="${product.nome}" class="modal-product-image">
            <h2 class="modal-product-title">${product.nome || 'Serviço sem nome'}</h2>
            <p class="modal-product-price">${precoFormatado}</p>
            <p class="modal-product-description">${product.descricao || 'Nenhuma descrição fornecida.'}</p>
            ${sellerHtml}
        `;
    };

    // Função para fechar o modal
    const closeProductModal = () => {
        modal.classList.remove('show');
    };
    
    modalCloseBtn.addEventListener('click', closeProductModal);
    modal.addEventListener('click', (event) => {
        if (event.target === modal) { // Fecha se clicar no fundo
            closeProductModal();
        }
    });

    // Função principal para carregar os produtos
    const loadProductsFromLocalStorage = () => {
        productGrid.innerHTML = '';
        try {
            const productsJSON = localStorage.getItem('produtos');
            products = productsJSON ? JSON.parse(productsJSON) : [];

            if (products.length === 0) {
                loader.style.display = 'none';
                productGrid.innerHTML = "<p>Nenhum serviço encontrado. Clique em 'Novo Serviço' para cadastrar o primeiro!</p>";
                return;
            }

            loader.style.display = 'flex';

            products.forEach((product) => {
                const imageUrl = product.imagem || 'https://via.placeholder.com/400x250?text=Sem+Imagem';
                const precoFormatado = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(product.preco);
                const card = document.createElement('div');
                card.classList.add('product-card');
                card.setAttribute('data-id', product.id);

                let ratingHtml = (product.avaliacao && product.avaliacao > 0) ?
                    `<div class="product-rating"><i class="fas fa-star filled"></i><span>${product.avaliacao.toFixed(1)}</span></div>` :
                    '<div class="product-rating-none">Sem avaliação</div>';

                card.innerHTML = `
                    <div class="product-image-container">
                        <img src="${imageUrl}" alt="${product.nome}" class="product-image">
                        <div class="product-price">${precoFormatado}</div>
                    </div>
                    <div class="product-info">
                        <div class="product-seller">
                            <span>${product.vendedor || 'Vendedor não informado'}</span>
                        </div>
                        <p class="product-title">${product.descricao}</p>
                        <div class="product-meta">${ratingHtml}</div>
                    </div>`;
                
                // Adiciona o evento de clique ao card
                card.addEventListener('click', () => showProductModal(product.id));

                productGrid.appendChild(card);
            });

            loader.style.display = 'none';

        } catch (error) {
            loader.style.display = 'none';
            console.error("Erro ao carregar produtos do Local Storage: ", error);
            productGrid.innerHTML = "<p>Ocorreu um erro ao carregar os serviços.</p>";
        }
    };

    loadProductsFromLocalStorage();
});