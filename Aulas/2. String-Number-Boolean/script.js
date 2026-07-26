"use strict";
{
    const frase = 'Front End';
    const preco = 500;
    const condi = preco > 100;
    if (typeof frase === 'string') {
        console.log('frase é string');
    }
    if (typeof preco === 'number') {
        console.log('preco é number');
    }
    if (typeof condi === 'boolean') {
        console.log('condi é boolean');
    }
    /** Aprendizados
     * - typeof é uma type guard, que é uma proteção do tipo do dado, dá uma garantia que o código não vai quebrar
     * - função Construtora: String / Number / Boolean != string, number, boolean
     */
}
