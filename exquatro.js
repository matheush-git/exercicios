const leia = require('readline-sync');

let num1 = leia.questionInt("Digite o numero 1: ");
let num2 = leia.questionInt("Digite o numero 2: ");
let num3 = leia.questionInt("Digite o numero 3: ");
let num4 = leia.questionInt("Digite o numero 4: ");
let produto = num1 * num2 - num3 * num4;
console.log("O produto foi de: ", produto)
