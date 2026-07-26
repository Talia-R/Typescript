{
  const numeros = [10, 30, 40, 5, 3, 30];
  const valores = [10, 'Taxas', 40, 'Produto', 3, 30];

  function maiorQue10(data: number[]) {
    return data.filter((n) => n > 10);
  }

  /** Outra sintaxe com Array<type>
   * function maiorQue10(data: Array<number>) {
   * return data.filter((n) => n > 10);
   * }
   */

  console.log(maiorQue10(numeros));

  function filtrarValores(data: (number | string)[]) {
    return data.filter(item => typeof item === 'number');
  }

  /** Outra sintaxe com Array<type>
   * function filtrarValores(data: Array<number | string>) {
   * return data.filter(item => typeof item === 'number');
   * }
   */

  console.log(filtrarValores(valores));

  // Exercício
  // Existem apenas dois níveis de cursos, Iniciante (iniciante) e Avançado (avancado). Se for para iniciante 
  // pinte o título de azul, para avançado pinte de vermelho.

  interface Curso {
    nome: string,
    horas: number,
    aulas: number,
    gratuito: boolean,
    tags: string[],
    idAulas: number[],
    nivel: "iniciante" | "avancado",
  }

  async function fetchCursos() {
    const response = await fetch('https://api.origamid.dev/json/cursos.json');
    const data = await response.json();
    mostrarCursos(data);
  }

  fetchCursos();

  function filtrarNivel(nivel: string) {
    const normalizarNome = nivel.trim().toLowerCase();
    return normalizarNome === "iniciante" ? "teal" : "darkred";
  }

  function mostrarCursos(cursos: Array<Curso>) {
    cursos.forEach(curso => {
      document.body.innerHTML += `
      <div>
        <h2 style="color: ${filtrarNivel(curso.nivel)}">${curso.nome}</h2>
        <p>Duração: ${curso.horas}</p>
        <p>Quantidade de aulas: ${curso.aulas}</p>
        <p>Gratuito? ${curso.gratuito ? "Sim" : "Não"}</p>
        <p>Tags: ${curso.tags.join(", ")}</p>
        <p>ID das aulas: ${curso.idAulas.join(" | ")}</p>
        <p>Nível: ${curso.nivel}</p>
      </div>
  `;
    });
  }

  /** Para lembrar: 
   * - Dois jeitos de declaração de tipo quando se é array: cursos: Array<Curso> || cursos: Curso[]
   */
}