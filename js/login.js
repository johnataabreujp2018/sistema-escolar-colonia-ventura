// ========================================
// Sistema Escolar Colônia Ventura
// login.js
// ========================================

// Usuários temporários (serão substituídos pelo cadastro depois)
const usuarios = [
    {
        usuario: "secretaria",
        senha: "123456",
        perfil: "Secretaria"
    },
    {
        usuario: "professor",
        senha: "123456",
        perfil: "Professor"
    }
];

// Função de login
function fazerLogin(usuario, senha) {

    const usuarioEncontrado = usuarios.find(u =>
        u.usuario === usuario && u.senha === senha
    );

    if (!usuarioEncontrado) {
        alert("Usuário ou senha inválidos!");
        return false;
    }

    localStorage.setItem("usuarioLogado", JSON.stringify(usuarioEncontrado));

    alert("Bem-vindo, " + usuarioEncontrado.perfil + "!");

    return true;
}

// Logout
function sairSistema() {
    localStorage.removeItem("usuarioLogado");
    location.reload();
}

// Retorna usuário logado
function usuarioLogado() {
    return JSON.parse(localStorage.getItem("usuarioLogado"));
}