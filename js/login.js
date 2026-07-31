/* ==========================================================
   EducaTefé
   Versão 1.0

   Login do Sistema
========================================================== */

function entrarComoSecretaria(){

    let senha = prompt("Senha da Secretaria");

    if(senha==="123456"){

        alert("Bem-vindo(a), Secretaria!");

        mostrarTela("dashboard");

        return;

    }

    alert("Senha incorreta.");

}

function entrarComoProfessor(){

    let senha = prompt("Senha do Professor");

    if(senha==="123456"){

        alert("Bem-vindo(a), Professor!");

        mostrarTela("dashboard");

        return;

    }

    alert("Senha incorreta.");

}