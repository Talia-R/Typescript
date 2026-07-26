"use strict";
{
    function preencherDados(dados) {
        document.body.innerHTML += `
      <div>
      <h2>${dados.nome}</h2>
      <p>${dados.preco}</p>
      <p>Inclui teclado: ${dados.teclado ? "sim" : "não"}</p>
      </div>
    `;
    }
    const computador = {
        nome: "Computador",
        preco: 2000,
        teclado: true
    };
    preencherDados(computador);
    function pintarCategoria(categoria) {
        console.log(categoria);
        if (categoria === 'design') {
            console.log("Pintar vermelho.");
        }
    }
    // printarCategoria("teste");
    pintarCategoria("design");
}
