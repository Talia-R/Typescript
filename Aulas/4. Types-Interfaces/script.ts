{
  interface InterfaceProduto {
    nome: string;
    preco: number;
    teclado: boolean;
  }

  type TypeProduto = {
    nome: string;
    preco: number;
    teclado: boolean;
  }

  function preencherDados(dados: InterfaceProduto) {
    document.body.innerHTML += `
      <div>
      <h2>${dados.nome}</h2>
      <p>${dados.preco}</p>
      <p>Inclui teclado: ${dados.teclado ? "sim" : "não"}</p>
      </div>
    `
  }

  const computador: InterfaceProduto = {
    nome: "Computador",
    preco: 2000,
    teclado: true
  }

  preencherDados(computador);

  type Categorias = "design" | "codigo" | "descod";

  function pintarCategoria(categoria: Categorias) {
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

  interface Empresa {
    nome: string,
    fundacao: number,
    pais: string
  }

  interface Item {
    nome: string,
    preco: number,
    descricao: string,
    garantia: string,
    seguroAcidentes: boolean,
    empresaFabricante: Empresa,
    empresaMontadora: Empresa
  }

  function showProduct(data: Item) {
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