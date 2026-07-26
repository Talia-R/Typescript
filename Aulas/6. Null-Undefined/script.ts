{
  
    // Jeitos diferentes de fazer a mesma verificação de Null
    const button = document.querySelector('button');
    const config = localStorage.getItem('config');

    if (button !== null) { // null é false por isso pode usar para verificação só if(button) que já retorna booleano
        button.click();
    }

    if (button) {
        button.click();
    }

    if (button) button.click();

    button?.click(); // verifica se é null e undefined

    console.log(typeof null);

    // Vendo se é undefined
    let total;
    console.log(total); // undefined

    const data = {};
    // console.log(data.nome); // undefined

    // Propriedades Opcional
    interface Product {
        nome?: string; // indica que pode criar o objeto tanto com nome quanto sem
    }

    const livro: Product = {};

    const jogo: Product = {
        nome: 'Ragnarok',
    };

    jogo.nome?.toLowerCase();
    livro.nome?.toLowerCase();

    /** Bom lembrar:
     * - Any: Quase nunca utilizamos como tipo porque pode ser qualquer coisa gerando grandes chances do código quebrar
     * - Tipos de return: null e undefined / null é quando não encontra e undefined tá instaciada mas não tem valor
     */
}