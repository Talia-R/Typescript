"use strict";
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
    if (button)
        button.click();
    button?.click(); // verifica se é null e undefined
    console.log(typeof null);
    // Vendo se é undefined
    let total;
    console.log(total); // undefined
    const data = {};
    const livro = {};
    const jogo = {
        nome: 'Ragnarok',
    };
    jogo.nome?.toLowerCase();
    livro.nome?.toLowerCase();
    /** Bom lembrar:
     * - Any: Quase nunca utilizamos como tipo porque pode ser qualquer coisa gerando grandes chances do código quebrar
     * - Tipos de return: null e undefined / null é quando não encontra e undefined tá instaciada mas não tem valor
     */
}
