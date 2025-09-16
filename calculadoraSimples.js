console.log("Calculadora Simples usando apenas Operadores\n");

const readline = require("readline-sync");

let num1 = parseFloat(readline.question("Digite o primeiro numero: "));
let num2 = parseFloat(readline.question("Digite o segundo numero: "));

console.log("Escolha a operação (+, -, *, /, %, **)");
let op = readline.question("Digite o símbolo da operação: ");
console.log();

let resultado =
  op === "+" ? num1 + num2 :
  op === "-" ? num1 - num2 :
  op === "*" ? num1 * num2 :
  op === "/" ? num1 / num2 :
  op === "%" ? num1 % num2 :
  op === "**" ? num1 ** num2 :
  "Operação inválida!";

console.log(`Resultado: ${resultado}`);