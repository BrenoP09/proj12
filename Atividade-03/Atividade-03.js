const numeros = [];
    for (let i = 0; i < 15; i++) {
    let numerodigitado = prompt(`Digite a ${i + 1}º idade:`);
    numeros.push(Number(numerodigitado));
}
const Multiplode = 10;
const Resultado = numeros.filter(num => num % Multiplode === 0 &&  num !== 0);
const lista = Resultado.map((num, i) => ` ${i + 1}º:  ${num}`);
alert(lista);