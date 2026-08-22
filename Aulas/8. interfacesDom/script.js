"use strict";
{
    // 1 - Selecione os elementos com a classe link.
    // 2 - Crie uma função que deve ser executada para cada elemento.
    // 3 - Modificar através da função o estilo da color e border.
    const links = document.querySelectorAll('.link');
    console.log(links);
    links.forEach(link => {
        if (link instanceof HTMLElement)
            modificarEstiloLink(link);
    });
    function modificarEstiloLink(link) {
        link.style.color = 'black';
        link.style.border = '5px solid purple';
    }
    /**
     * A ideia é entender que todos os elementos tem um ancestral em comum então ao tentar manipular elementos diferentes
     * usa o instaceof of com um ancestral em comum
     *
     * Jeitos de verificar classe ancestral:
     * 1) console.dir(elemento) e procura o prototype no final da classe
     * 2) console.dir(elemento.__proto__.__proto__. ...) nao funciona em todos browsers | péssimo jeito de fazer só usa para debbugar
     *
     * Att: interface não pega no instaceof, só classes
     */
}
