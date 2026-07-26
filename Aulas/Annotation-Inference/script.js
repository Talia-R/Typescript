"use strict";
{ // Como boa prática não é necessário declarar valores de variaveis que dá para inferir
    const produto = "Livro";
    const preco = 200;
    const carro = {
        marca: "Audi",
        portas: 5,
    };
    // as declarações serão mais utilizadas quando estamos lidando com funções (onde não se sabe como os parâmetros irão 
    // retornar)
    function somar(a, b) {
        return a + b;
    }
    console.log(somar(2, 3));
    const nintendo = {
        nome: "Nintendo",
        preco: "2000",
    };
    function transformarPreco(produto) {
        produto.preco = `R$ ${produto.preco}`;
        return produto;
    }
    console.log(transformarPreco(nintendo));
    // Exercícios arrumando erros das funções abaixo:
    /** 1)
      function normalizarTexto(texto) {
        return texto.trims().toLowercase();
      }
    */
    function normalizarTexto(texto) {
        return texto.trim().toLowerCase();
    }
    console.log(normalizarTexto("         ARRUMANDO OS ERROS DA FUNÇÃO ABAIXO.       "));
    /** 2)
       * const input = document.querySelector('input');
  
      const total = localStorage.getItem('total');
      input.value = total;
      calcularGanho(input.value);
  
      function calcularGanho(value) {
        const p = document.querySelector('p');
        p.innerText = `ganho total: ${value + 100 - value * 0.2}`;
      }
  
      function totalMudou() {
        const value = Number(input.value);
        localStorage.setItem('total', value);
        calcularGanho(value);
      }
  
      input.addEventListener('keyup', totalMudou);
    */
    const input = document.querySelector('input');
    const total = localStorage.getItem('total');
    if (input && total) {
        input.value = total;
        calcularGanho(Number(input.value));
    }
    function calcularGanho(value) {
        const p = document.querySelector('p');
        if (p) {
            p.innerText = `ganho total: ${value + 100 - value * 0.2}`;
        }
    }
    function totalMudou() {
        if (input) {
            localStorage.setItem('total', input.value);
            calcularGanho(Number(input.value));
        }
    }
    if (input) {
        input.addEventListener('keyup', totalMudou);
    }
    /**
     * Aprendizados:
     * - Anotar tipo de dado na declaração de função
     * - Ficar atenta ao tipo de dado que vai usar, se declarou como Number observar onde ter possíveis usos como String para
     * fazer casting
     * - Tomar cuidado ao pegar fazer métodos que chamem váriaveis que podem ou não existir na página atual, o ideal nesse
     * cenário é confirmar a existência do elemento para não quebrar o código
     */
}
