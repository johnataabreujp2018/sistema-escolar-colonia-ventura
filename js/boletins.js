/* ==========================================================
   EducaTefé
   Versão 0.1.0

   Módulo:
   Boletins
========================================================== */

function abrirBoletimIndividual(){

    const alunos = Banco.listar("alunos");

    if(alunos.length===0){

        alert("Não existem alunos cadastrados.");

        return;

    }

    let lista="";

    alunos.forEach((a,i)=>{

        lista += `${i} - ${a.nome}\n`;

    });

    let indice = prompt(

        "Escolha o aluno:\n\n"+lista

    );

    if(indice===null)return;

    const aluno = alunos[indice];

    if(!aluno)return;

    const notas = Banco.listar("notas")
        .filter(n=>n.alunoID===aluno.id);

    let texto = "";

    texto += "=================================\n";
    texto += "          BOLETIM ESCOLAR\n";
    texto += "=================================\n\n";

    texto += "Aluno: "+aluno.nome+"\n";
    texto += "Turma: "+aluno.turma+"\n";
    texto += "Turno: "+aluno.turno+"\n\n";

    notas.forEach(n=>{

        texto +=
            n.disciplina+
            " | "+
            n.bimestre+
            "º Bim | Nota: "+
            n.nota+
            " | Faltas: "+
            n.faltas+
            "\n";

    });

    alert(texto);

}