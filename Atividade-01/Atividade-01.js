const numeros = [];
    for (let i = 0; i < 8; i++) {
    let numerodigitado = prompt(`Digite a ${i + 1}º idade:`);
    numeros.push(Number(numerodigitado));
}
let soma = 0
for ( let i = 0; i < numeros.length; i ++){
    soma=  soma + numeros[i];
}
const média = soma / numeros.length;
alert (`A média da idade é de ${média} anos`);