{

  type Produto = {
    nome: string;
    preco: number;
    teclado: boolean;
  }

  function preencherDados(dados: Produto) {
    document.body.innerHTML += `
      <div>
      <h2>${dados.nome}</h2>
      <p>${dados.preco}</p>
      <p>Inclui teclado: ${dados.teclado ? "sim" : "não"}</p>
      </div>
    `
  }

  const computador: Produto = {
    nome: "Computador",
    preco: 2000,
    teclado: true
  }

  preencherDados(computador);

  type Categorias = "design" | "codigo" | "descod";

  function pintarCategoria(categoria: Categorias) {
    console.log(categoria);
    if(categoria === 'design') {
      console.log("Pintar vermelho.");
      
    }
  }

  // printarCategoria("teste");
  pintarCategoria("design");
}