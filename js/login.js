/* ==========================================================
   Sistema Escolar Colônia Ventura
   login.js
   Versão Beta 0.2
========================================================== */

const LOGIN = {

    usuarios: [

        {
            usuario: "secretaria",
            senha: "123456",
            perfil: "secretaria",
            nome: "Secretaria Escolar"
        },

        {
            usuario: "professor",
            senha: "123456",
            perfil: "professor",
            nome: "Professor"
        }

    ],

    entrar(usuario, senha){

        const usuarioEncontrado = this.usuarios.find(u =>

            u.usuario === usuario &&
            u.senha === senha

        );

        if(!usuarioEncontrado){

            alert("Usuário ou senha incorretos.");

            return false;

        }

        localStorage.setItem(

            "usuarioLogado",

            JSON.stringify(usuarioEncontrado)

        );

        return true;

    },

    sair(){

        localStorage.removeItem("usuarioLogado");

        location.reload();

    },

    usuario(){

        return JSON.parse(

            localStorage.getItem("usuarioLogado")

        );

    },

    logado(){

        return this.usuario()!=null;

    }

};