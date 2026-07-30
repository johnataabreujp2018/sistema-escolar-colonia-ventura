/* ==========================================================
   EducaTefé
   Versão 0.1.0

   Relatórios
========================================================== */

function abrirRelatorios(){

    const turmas=Banco.listar("turmas");

    const alunos=Banco.listar("alunos");

    const professores=Banco.listar("professores");

    let texto="";

    texto+="========= RELATÓRIO =========\n\n";

    texto+="Turmas cadastradas: "+turmas.length+"\n";

    texto+="Alunos cadastrados: "+alunos.length+"\n";

    texto+="Professores cadastrados: "+professores.length+"\n\n";

    turmas.forEach(t=>{

        let quantidade=
            alunos.filter(a=>a.turma===t.serie+" "+t.turma).length;

        texto+=
            t.serie+" "+t.turma+
            " → "+quantidade+
            " alunos\n";

    });

    alert(texto);

}