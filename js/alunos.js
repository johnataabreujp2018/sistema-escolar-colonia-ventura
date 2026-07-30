/* ==========================================================
   EducaTefé
   Versão 0.1.0

   Módulo:
   Alunos
========================================================== */

document.addEventListener("DOMContentLoaded",()=>{

    const botao=document.getElementById("novoAluno");

    if(botao){

        botao.addEventListener("click",novoAluno);

    }

});

function novoAluno(){

    let id=prompt("ID (Matrícula do aluno)");

    if(!id)return;

    let nome=prompt("Nome Completo");

    if(!nome)return;

    let nascimento=prompt("Data de Nascimento");

    let cpf=prompt("CPF (Opcional)");

    let turmas=Banco.listar("turmas");

    if(turmas.length==0){

        alert("Cadastre uma turma primeiro.");

        return;

    }

    let lista="";

    turmas.forEach((t,i)=>{

        lista+=`${i} - ${t.serie} ${t.turma}\n`;

    });

    let indice=prompt(

        "Escolha a turma digitando o número:\n\n"+lista

    );

    if(indice===null)return;

    let turma=turmas[indice];

    if(!turma){

        alert("Turma inválida.");

        return;

    }

    Banco.adicionar("alunos",{

        id:id,

        nome:nome,

        nascimento:nascimento,

        cpf:cpf,

        turma:turma.serie+" "+turma.turma,

        ensino:turma.ensino,

        turno:turma.turno

    });

    listarAlunos();

    atualizarDashboard();

}

function listarAlunos(){

    const lista=document.getElementById("listaAlunos");

    if(!lista)return;

    lista.innerHTML="";

    Banco.listar("alunos").forEach((aluno,indice)=>{

        lista.innerHTML+=`

        <div class="card">

            <h3>${aluno.nome}</h3>

            <p><b>ID:</b> ${aluno.id}</p>

            <p><b>Nascimento:</b> ${aluno.nascimento}</p>

            <p><b>CPF:</b> ${aluno.cpf}</p>

            <p><b>Turma:</b> ${aluno.turma}</p>

            <p><b>Turno:</b> ${aluno.turno}</p>

            <br>

            <button onclick="editarAluno(${indice})">

                ✏ Editar

            </button>

            <button onclick="excluirAluno(${indice})">

                🗑 Excluir

            </button>

        </div>

        `;

    });

}

function excluirAluno(indice){

    if(confirm("Excluir este aluno?")){

        Banco.remover("alunos",indice);

        listarAlunos();

        atualizarDashboard();

    }

}

function editarAluno(indice){

    alert("Função disponível na versão 0.2");

}

listarAlunos();