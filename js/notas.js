/* ==========================================================
   EducaTefé
   Versão 0.1.0

   Módulo:
   Lançamento de Notas
========================================================== */

const disciplinasFund1 = [
    "Língua Portuguesa",
    "Ensino das Artes",
    "Educação Física",
    "Matemática",
    "Ciências Naturais",
    "Ensino Religioso",
    "Geografia",
    "História"
];

const disciplinasFund2 = [
    "Língua Portuguesa",
    "Ensino das Artes",
    "Educação Física",
    "Matemática",
    "Ciências Naturais",
    "Ensino Religioso",
    "Geografia",
    "História",
    "Língua Inglesa"
];

function abrirLancamentoNotas(){

    const alunos = Banco.listar("alunos");

    if(alunos.length==0){

        alert("Cadastre alunos primeiro.");

        return;

    }

    let lista="";

    alunos.forEach((a,i)=>{

        lista += `${i} - ${a.nome} (${a.turma})\n`;

    });

    let indice = prompt(
        "Escolha o aluno:\n\n"+lista
    );

    if(indice===null)return;

    const aluno = alunos[indice];

    if(!aluno){

        alert("Aluno inválido.");

        return;

    }

    let bimestre = prompt(
        "Digite o bimestre (1,2,3 ou 4)"
    );

    if(!bimestre)return;

    const disciplinas =
        aluno.ensino=="Fundamental I"
        ? disciplinasFund1
        : disciplinasFund2;

    let notas = Banco.listar("notas");

    disciplinas.forEach(d=>{

        let nota = prompt(`${d}\nNota`);

        let faltas = prompt(`${d}\nFaltas`);

        notas.push({

            alunoID: aluno.id,

            aluno: aluno.nome,

            turma: aluno.turma,

            bimestre: Number(bimestre),

            disciplina: d,

            nota: nota,

            faltas: faltas

        });

    });

    Banco.salvar("notas",notas);

    alert("Notas salvas com sucesso!");

}