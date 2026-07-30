/* ==========================================================
   EducaTefé
   Versão 0.1.0

   Módulo:
   Professores
========================================================== */

document.addEventListener("DOMContentLoaded",()=>{

    listarProfessores();

});

function novoProfessor(){

    let nome=prompt("Nome do Professor");

    if(!nome)return;

    let cpf=prompt("CPF");

    let disciplina=prompt("Disciplina");

    let telefone=prompt("Telefone");

    Banco.adicionar("professores",{

        id:Date.now(),

        nome:nome,

        cpf:cpf,

        disciplina:disciplina,

        telefone:telefone

    });

    listarProfessores();

    atualizarDashboard();

}

function listarProfessores(){

    const lista=document.getElementById("listaProfessores");

    if(!lista)return;

    let html=`

        <button onclick="novoProfessor()">

            ➕ Novo Professor

        </button>

        <br><br>

    `;

    Banco.listar("professores").forEach((professor,indice)=>{

        html+=`

        <div class="card">

            <h3>${professor.nome}</h3>

            <p><b>Disciplina:</b> ${professor.disciplina}</p>

            <p><b>CPF:</b> ${professor.cpf}</p>

            <p><b>Telefone:</b> ${professor.telefone}</p>

            <br>

            <button onclick="editarProfessor(${indice})">

                ✏ Editar

            </button>

            <button onclick="excluirProfessor(${indice})">

                🗑 Excluir

            </button>

        </div>

        `;

    });

    lista.innerHTML=html;

}

function excluirProfessor(indice){

    if(confirm("Excluir professor?")){

        Banco.remover("professores",indice);

        listarProfessores();

        atualizarDashboard();

    }

}

function editarProfessor(indice){

    alert("Disponível na versão 0.2");

}