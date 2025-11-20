/*
Teste de Velocidade

Escreva um programa em javascript que permita inserir o nome e a velocidade de dois veículos e exiba na tela uma 
mensagem dizendo qual dos dois é mais rápido (ou que as velocidades são iguais se este for o caso)
*/

let veiculo1 = prompt("qual é nome do primeiro veiculo?");
let veiculo2 = prompt("qual o nome do segundo veiculo?");

alert("Os veiculos são " + veiculo1 + " e " + veiculo2);

let velocidade_veiculo1 = Number(
  prompt("Qual seria a velocidade do veiculo 1?")
);
let velocidade_veiculo2 = Number(
  prompt("Qual seria a velocidade do veiculo 2?")
);

if (velocidade_veiculo1 > velocidade_veiculo2) {
  alert(veiculo1 + "é mais rapido do que o " + veiculo2);
} else if (velocidade_veiculo1 < velocidade_veiculo2) {
  alert(veiculo2 + " é mais rapido do que o " + veiculo1);
} else {
  alert("os dois veiculos tem a mesma velocidade");
}
