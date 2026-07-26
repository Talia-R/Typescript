"use strict";
{
    let total = 200;
    total = "2000";
    function isNumber(value) {
        if (typeof value === 'number')
            return true;
        return false;
    }
    console.log(isNumber('200'));
    /** Aprendizados
     * É bom sempre retornar um tipo de valor dentro da função: booleano / string / numero
    */
    // optionalChain
    const button = document.querySelector("button"); // isso retorna HTMLButtonElement | null pq o ts não sabe se o elemento existe na tela
    if (button) {
        button.click();
    }
    /** Aprendizados
     * outra forma de escrever com Optional chaining
     * executa o click só se o button for diferente de null
    */
    button?.click();
    // Exercício
    // 1 - Crie uma função chamada toNumber
    // 2 - A função pode receber number | string
    // 3 - Se a função receber um número, retorne um número
    // 4 - Se a função receber uma string, retorne um número
    // 5 - Se ela receber algo diferente, retorne um erro. (throw "value deve ser um número ou uma string")
    function toNumber(value) {
        if (typeof value === "number") {
            return value;
        }
        if (typeof value === 'string')
            return Number(value);
        throw new Error("value deve ser um número ou uma string.");
    }
    console.log("Exercício: ");
    console.log(toNumber(2));
    console.log(toNumber('10'));
    // console.log(toNumber(toNumber(true)));
}
