"use strict";
{
    class Produto {
        nome; // esse nome se refere ao this.nome
        // preco: number;
        constructor(nome) {
            this.nome = nome;
            // this.preco = preco;
        }
    }
    const livro = new Produto("Mistborn");
    console.log(livro);
    // instaceof (retorna boolean) verifica se um objeto é instacia de uma classe, se ela foi criada a partir de uma 
    // classe especifica ou  herda de outra
    console.log(livro instanceof Produto);
    class Livro extends Produto {
        autor;
        constructor(autor) {
            super('Mistborn');
            this.autor = autor;
        }
    }
    class Jogo {
        jogadores;
        constructor(jogadores) {
            this.jogadores = jogadores;
        }
    }
    function buscarProduto(busca) {
        if (busca === 'O Hobbit')
            return new Livro('J.R.R Tolkien');
        if (busca === 'Dark Souls')
            return new Jogo(1);
        return;
    }
    const produto = buscarProduto("O Hobbit");
    // produto. // isso dá erro por porque o js ainda não sabe oq a função retorna até pq ela pode ser null se usar ?. também
    // dá erro porque ela não sabe se é um jogo ou livro (só sabe oq é na hora de execução)
    if (produto instanceof Livro) { // aqui dá certo porque só permite ocorrer se for uma instancia de livro, e por consequência vai limitar o acesso a apenas atributos da classe
        produto.autor;
    }
    // exercicio
    // 1 - Selecione o link utilizando o método getElementById.
    // 2 - Substitua o href do link(HTMLAnchorElement) de http:// para https://.
    // <a id="origamid" href = "http://www.origamid.com" > Origamid </a> ps.: colado no html
    const link = document.getElementById('origamid');
    console.log(link);
    if (link instanceof HTMLAnchorElement) {
        link.href = link.href.replace('http:', 'https:');
    }
    console.log(link);
}
