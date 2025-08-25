const leia = require('readline-sync');

let nota1
let note2
let nota3
let nota4
let mediaFinal
nota1 = leia.questionFloat("Digite a primeira nota: ");
nota2 = leia.questionFloat("Digite a segunda nota: " );
nota3 = leia.questionFloat("Digite a terceira nota: " );
nota4 = leia.questionFloat("Digite a quarta nota: " );
mediaFinal = (nota1+ nota2+ nota3 + nota4) / 4;
console.log("A media final foi de: ", mediaFinal.toFixed(2));