/* ==========================================================
   EducaTefé
   Versão 0.1.0

   Módulo:
   Turmas
========================================================== */

document.addEventListener("DOMContentLoaded",()=>{

    const botao=document.getElementById("novaTurma");

    if(botao){

        botao.addEventListener("click",novaTurma);

    }

});

function novaTurma(){

    let serie=prompt(
        "Série\n\nExemplo:\n1º Ano\n2º Ano\n...\n9º Ano"
    );

    if(!serie)return;

    let turma=prompt("Turma (A, B, C...)");

    if(!turma)return;

    let turno=prompt(
        "Turno\n\nMatutino\nVespertino"
    );

    if(!turno)return;

    let professor=prompt(
        "Professor(a) Regente"
    );

    let diario=prompt(
        "Número do Diário"
    );

    let ensino;

    if(parseInt(serie)<=5){

        ensino="Fundamental I";

    }else{

        ensino="Fundamental II";

    }

    Banco.adicionar("turmas",{

        id:Date.now(),

        serie:serie,

        turma:turma,

        ensino:ensino,

        turno:turno,

        professor:professor,

        diario:diario

    });

    listarTurmas();

    atualizarDashboard();

}

function listarTurmas(){

    const lista=document.getElementById("listaTurmas");

    if(!lista)return;

    lista.innerHTML="";

    Banco.listar("turmas").forEach((turma,indice)=>{

        lista.innerHTML+=`

        <div class="card">

            <h3>${turma.serie} ${turma.turma}</h3>

            <p><b>Ensino:</b> ${turma.ensino}</p>

            <p><b>Turno:</b> ${turma.turno}</p>

            <p><b>Professor:</b> ${turma.professor}</p>

            <p><b>Diário:</b> ${turma.diario}</p>

            <br>

            <button onclick="editarTurma(${indice})">
                ✏ Editar
            </button>

            <button onclick="excluirTurma(${indice})">
                🗑 Excluir
            </button>

        </div>

        `;

    });

}

function excluirTurma(indice){

    if(confirm("Excluir esta turma?")){

        Banco.remover("turmas",indice);

        listarTurmas();

        atualizarDashboard();

    }

}

function editarTurma(indice){

    alert("Esta função será implementada na versão 0.2.");

}

listarTurmas();