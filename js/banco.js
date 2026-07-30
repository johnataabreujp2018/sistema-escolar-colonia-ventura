/* ==========================================================
   EducaTefé
   Versão 0.1.0

   Arquivo:
   banco.js

   Responsável pelo armazenamento dos dados.
==========================================================*/

const Banco = {

    iniciar(){

        this.criar("turmas");
        this.criar("alunos");
        this.criar("professores");
        this.criar("notas");
        this.criar("boletins");
        this.criar("configuracoes");

    },

    criar(nome){

        if(localStorage.getItem(nome)==null){

            localStorage.setItem(nome,"[]");

        }

    },

    listar(nome){

        return JSON.parse(localStorage.getItem(nome));

    },

    salvar(nome,dados){

        localStorage.setItem(
            nome,
            JSON.stringify(dados)
        );

    },

    adicionar(nome,objeto){

        let lista=this.listar(nome);

        lista.push(objeto);

        this.salvar(nome,lista);

    },

    remover(nome,indice){

        let lista=this.listar(nome);

        lista.splice(indice,1);

        this.salvar(nome,lista);

    },

    atualizar(nome,indice,objeto){

        let lista=this.listar(nome);

        lista[indice]=objeto;

        this.salvar(nome,lista);

    }

}

Banco.iniciar();