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
    // Exercicio
    async function fetchProduct() {
        const response = await fetch('https://api.origamid.dev/json/notebook.json');
        const data = await response.json();
        showProduct(data);
    }
    fetchProduct();
    function showProduct(data) {
        document.body.innerHTML = `
    <div>
      <h2>${data.nome}</h2>
      <p>${data.preco}</p>
      <p>${data.descricao}</p>
      <p>${data.garantia}</p>
      <p>${data.seguroAcidentes}</p>
      <h3>${data.empresaFabricante.nome}</h3>
      <p>${data.empresaFabricante.fundacao}</p>
      <p>${data.empresaFabricante.pais}</p>
      <h3>${data.empresaMontadora.nome}</h3>
      <p>${data.empresaMontadora.fundacao}</p>
      <p>${data.empresaMontadora.pais}</p>
    </div>
  `;
    }
    /** Para lembrar
     * - É bom usar type para dados mais diretos e Interface quando é um objeto
     * - Dá para filtrar o tipo logo na declaração da interface ao invés de usar um tipo de dado, usa string escrita: nivel: "iniciante" | "avancado",
  
     */
}
