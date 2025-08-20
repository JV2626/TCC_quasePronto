// Configuração do Firebase (copiada de seus outros arquivos)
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
const auth = firebase.auth(); // Obtém o serviço de autenticação

document.addEventListener('DOMContentLoaded', () => {
    // Verifica se o usuário está logado. Se não, redireciona para o login.
    auth.onAuthStateChanged(user => {
        if (!user) {
            alert("Você precisa estar logado para cadastrar um serviço.");
            window.location.href = 'login.html';
        }
    });

    // Elementos do DOM
    const productName = document.getElementById('productName');
    const deliveryTime = document.getElementById('deliveryTime');
    const price = document.getElementById('price');
    const description = document.getElementById('description');
    const sellerName = document.getElementById('sellerName');
    const rating = document.getElementById('rating');
    const imageUpload = document.getElementById('imageUpload');
    const imagePreview = document.getElementById('imagePreview');
    const publishBtn = document.getElementById('publishBtn');

    let uploadedImageBase64 = "";

    const checkFormValidity = () => {
        const areTextFieldsValid = productName.value.trim() !== '' &&
                                 deliveryTime.value.trim() !== '' &&
                                 price.value.trim() !== '' &&
                                 description.value.trim() !== '' &&
                                 sellerName.value.trim() !== '' &&
                                 rating.value.trim() !== '';
        const isImageUploaded = uploadedImageBase64 !== "";
        publishBtn.disabled = !(areTextFieldsValid && isImageUploaded);
    };

    imageUpload.addEventListener('change', (event) => {
        const file = event.target.files[0];
        if (file) {
            const fileSizeInMB = file.size / 1024 / 1024;
            const maxSizeInMB = 4.5;

            if (fileSizeInMB > maxSizeInMB) {
                alert(`A imagem é muito grande (${fileSizeInMB.toFixed(2)} MB). Por favor, escolha um arquivo menor que ${maxSizeInMB} MB.`);
                imageUpload.value = "";
                return;
            }

            const reader = new FileReader();
            reader.onload = (e) => {
                uploadedImageBase64 = e.target.result;
                imagePreview.src = uploadedImageBase64;
                imagePreview.style.display = 'block';
                checkFormValidity();
            };
            reader.onerror = (error) => {
                console.error("Ocorreu um erro ao ler o arquivo:", error);
                alert("Não foi possível ler o arquivo de imagem. Por favor, tente outro.");
            };
            reader.readAsDataURL(file);
        }
    });

    document.querySelectorAll('.input-field').forEach(input => {
        input.addEventListener('input', checkFormValidity);
    });

    publishBtn.addEventListener('click', () => {
        const user = auth.currentUser; // Pega o usuário logado no momento do clique

        // Verifica novamente se o usuário está logado antes de publicar
        if (!user) {
            alert("Sua sessão expirou. Por favor, faça login novamente.");
            window.location.href = 'login.html';
            return;
        }

        const uniqueProductId = `prod_${Date.now()}`;
        const product = {
            id: uniqueProductId,
            nome: productName.value.trim(),
            prazo: deliveryTime.value.trim(),
            preco: parseFloat(price.value),
            descricao: description.value.trim(),
            vendedor: sellerName.value.trim(),
            avaliacao: parseFloat(rating.value),
            imagem: uploadedImageBase64,
            
            // ======================================================
            // CHAVE DA SOLUÇÃO: ADICIONANDO O ID DO VENDEDOR
            // ======================================================
            vendedorId: user.uid 
        };

        try {
            const existingProductsJSON = localStorage.getItem('produtos');
            let products = existingProductsJSON ? JSON.parse(existingProductsJSON) : [];
            products.push(product);
            localStorage.setItem('produtos', JSON.stringify(products));
            alert("Serviço publicado com sucesso!");
            window.location.href = 'vendas.html';
        } catch (error) {
            console.error("Erro ao salvar no Local Storage: ", error);
            alert("Ocorreu um erro ao publicar o serviço. Verifique o console para mais detalhes.");
        }
    });

    checkFormValidity();
});