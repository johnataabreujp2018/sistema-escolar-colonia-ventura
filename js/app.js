/* ==========================================================
   EducaTefé
   Arquivo: js/app.js
   Controle geral da interface
========================================================== */

const paginas = document.querySelectorAll(".pagina");

function mostrarTela(id){

    paginas.forEach(pagina=>{

        pagina.classList.add("oculto");

    });

    document
        .getElementById(id)
        .classList.remove("oculto");

}

/* ==========================================================

Atualiza Dashboard

========================================================== */

function atualizarDashboard(){

    const turmas =
        JSON.parse(localStorage.getItem("turmas") || "[]");

    const alunos =
        JSON.parse(localStorage.getItem("alunos") || "[]");

    const professores =
        JSON.parse(localStorage.getItem("professores") || "[]");

    document.getElementById("totalTurmas").textContent =
        turmas.length;

    document.getElementById("totalAlunos").textContent =
        alunos.length;

    document.getElementById("totalProfessores").textContent =
        professores.length;

}

/* ==========================================================

Inicialização

========================================================== */

window.onload = ()=>{

    Banco.iniciar();

    atualizarDashboard();

}