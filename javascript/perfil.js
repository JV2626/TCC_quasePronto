// MUDANÇA: Os imports foram removidos, pois os scripts já estão no HTML.

// Configuração do Firebase (use suas credenciais)
const firebaseConfig = {
    apiKey: "AIzaSyAKTwMCe5sUPoZz5jwSYV1WiNmGjGxNxY8",
    authDomain: "tcciwill.firebaseapp.com",
    projectId: "tcciwill",
    storageBucket: "tcciwill.appspot.com", // Verifique se o bucket de armazenamento está correto
    messagingSenderId: "35460029082",
    appId: "1:35460029082:web:90ae52ac65ff355d8f9d23"
};

// MUDANÇA: Inicialização e obtenção dos serviços no estilo da v8
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();

// Quando a página carregar
document.addEventListener('DOMContentLoaded', () => {
    // MUDANÇA: auth.onAuthStateChanged no estilo da v8
    auth.onAuthStateChanged(async (user) => {
        if (user) {
            // Usuário está logado
            console.log("Usuário logado:", user.uid);
            
            // Busca os dados adicionais no Firestore
            try {
                // MUDANÇA: Busca de documento no Firestore no estilo da v8
                const userDoc = await db.collection("vendedores").doc(user.uid).get();
                
                if (userDoc.exists) {
                    const userData = userDoc.data();
                    console.log("Dados do usuário:", userData);
                    
                    // Preenche os dados na página
                    document.getElementById('userName').textContent = userData.nome || "Não informado";
                    document.getElementById('userEmail').textContent = user.email;
                    document.getElementById('userEmail2').textContent = user.email;
                    document.getElementById('userPhone').textContent = userData.telefone || "Não informado";
                    document.getElementById('userClass').textContent = userData.turma || "Não informada";
                    
                    // Se tiver foto de perfil (opcional)
                    if (userData.fotoPerfil) {
                        document.getElementById('profilePic').src = userData.fotoPerfil;
                    }
                } else {
                    console.log("Nenhum dado adicional encontrado!");
                }
            } catch (error) {
                console.error("Erro ao buscar dados:", error);
                alert("Erro ao carregar perfil. Tente novamente mais tarde.");
            }
        } else {
            // Usuário não está logado, redireciona
            alert("Você precisa estar logado para acessar esta página!");
            window.location.href = "login.html";
        }
    });
});