const idade = []; 
    for (let i = 0; i < 8; i++) {
    let idadedigitada = prompt(`Digite a ${i + 1}º idade:`);
    idade.push(Number(idadedigitada));
}
idade.sort((a, b) => b - a);
const Maiorque25 = idade.filter(num => num >= 25);
const MaiorAoMenor = Maiorque25.map((num, i) => `${i + 1}º:  ${num}`);
alert(MaiorAoMenor.join('\n'));