const leia = require('readline-sync');

let salario = leia.questionFloat("Digite o seu salario: ");
let abono = leia.questionFloat("Digite o abono salarial: ");
let valorTotal = salario + abono; 
console.log("O valor total foi de:", valorTotal.toLocaleString("pt-BR", {style: "currency", currency: "BRL"}));