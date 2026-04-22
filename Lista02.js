const prompt = require('prompt-sync')();

//Faça um algoritmo que leia os valores de A, B, C e em seguida imprima na tela a soma entre A e B é mostre se a soma é menor que C.

let A = Number(prompt("Digite o valor de A: "));
let B = Number(prompt("Digite o valor de B: "));
let C = Number(prompt("Digite o valor de C: "));

let soma = A + B;
console.log("A soma de A + B é: " + soma);

if (soma < C) {
    console.log("A soma é menor que C");
} else {
    console.log("A soma não é menor que C");
}

console.log("\n-------------ex 02-------------\n");

/*ex 02 : Faça um algoritmo que leia dois valores inteiros A e B, se os valores de A e B forem
iguais, deverá somar os dois valores,
caso contrário devera multiplicar A por B. Ao final de qualquer um dos cálculos deve-
se atribuir o resultado a uma variável C e
imprimir seu valor na tela */

let valor_a = Number(prompt("Digite o valor de A:"));
let valor_b = Number(prompt("Digite o valor de B:"));
let valor_c;

if (valor_a === valor_b) {
    valor_c = valor_a + valor_b;
    console.log("Valores iguais! Somando... Resultado: " + valor_c);
} else {
    valor_c = valor_a * valor_b;
    console.log("Valores diferentes! Multiplicando... Resultado: " + valor_c);
}

console.log("\n-------------ex 03-------------\n");

/*ex 03 : Faça um algoritmo que receba um número inteiro e imprima na tela o seu
antecessor e o seu sucessor. */

let numero_inteiro = Number(prompt("Digite um número inteiro: "));

let antecessor = numero_inteiro - 1;
let sucessor = numero_inteiro + 1;

console.log("O antecessor de " + numero_inteiro + " é: " + antecessor);
console.log("O sucessor de " + numero_inteiro + " é: " + sucessor);

console.log("\n-------------ex 04-------------\n");


/* ex 04 : Faça um algoritmo que leia três valores inteiros diferentes e imprima na tela os
valores em ordem decrescente. */

let valor1 = Number(prompt("Digite o primeiro valor inteiro: "));
let valor2 = Number(prompt("Digite o segundo valor inteiro: "));
let valor3 = Number(prompt("Digite o terceiro valor inteiro: "));

if (valor1 >= valor2 && valor1 >= valor3) {
    if (valor2 >= valor3) console.log("Ordem: " + valor1 + ", " + valor2 + ", " + valor3);
    
    else console.log("Ordem: " + valor1 + ", " + valor3 + ", " + valor2);

} else if (valor2 >= valor1 && valor2 >= valor3) {

    if (valor1 >= valor3) console.log("Ordem: " + valor2 + ", " + valor1 + ", " + valor3);
    else console.log("Ordem: " + valor2 + ", " + valor3 + ", " + valor1);

} else {
    
    if (valor1 >= valor2) console.log("Ordem: " + valor3 + ", " + valor1 + ", " + valor2);
    else console.log("Ordem: " + valor3 + ", " + valor2 + ", " + valor1);
}

console.log("\n-------------ex 05-------------\n");


/* ex 05 : Faça um algoritmo que receba um valor A e B, e troque o valor de A por B e o
valor de B por A e imprima na tela os valores trocados. */

let valorA = prompt("Digite o valor de A: ");
let valorB = prompt("Digite o valor de B: ");

console.log("Antes da troca: A = " + valorA + ", B = " + valorB);

let temp = valorA; // Armazena o valor de A temporariamentefv
valorA = valorB;   // A recebe o valor de B
valorB = temp;    // B recebe o valor armazenado de A

console.log("Depois da troca: A = " + valorA + ", B = " + valorB);

console.log("\n-------------ex 06-------------\n");

/* ex 06 : Faça um algoritmo que leia o ano em que uma pessoa nasceu, imprima na tela
quantos anos, meses e dias essa pessoa ja viveu. Leve em
consideração o ano com 365 dias e o mês com 30 dias.
(Ex: 5 anos, 2 meses e 15 dias de vida) */

let anoNascimento = Number(prompt("Digite o ano de nascimento: "));
let anoAtual = Number(prompt("Digite o ano atual: "));

let idadeAnos = anoAtual - anoNascimento;
let idadeMeses = idadeAnos * 12;
let idadeDias = idadeAnos * 365;

console.log("A pessoa tem " + idadeAnos + " anos, " + idadeMeses + " meses e " + idadeDias + " dias de vida.");

console.log("\n-------------ex 07-------------\n");

/* ex 07 : Faça um algoritmo que leia uma temperatura em Fahrenheit e calcule a
temperatura correspondente em grau Celsius. Imprima na tela as duas
temperaturas.
Fórmula: C = (5 * ( F-32) / 9) */

let tempFahrenheit = Number(prompt("Digite a temperatura em Fahrenheit: "));

let tempCelsius = (5 * (tempFahrenheit - 32)) / 9;

console.log(`A temperatura em Fahrenheit é: ${tempFahrenheit}°F`);
console.log(`A temperatura correspondente em Celsius é: ${tempCelsius.toFixed(2)}°C`);

console.log("\n-------------ex 08-------------\n");

/* ex 08 : Francisco tem 1,50m e cresce 2 centímetros por ano, enquanto Sara tem 1,10m e
cresce 3 centímetros por ano. Faça um algoritmo que calcule e imprima na tela em
quantos anos serão necessários para que Francisco seja maior que Sara.  sem usar loop,  while ou funções */

let alturaFrancisco = 1.50;
let alturaSara = 1.10;

let crescimentoFrancisco = 0.02;
let crescimentoSara = 0.03;

let anos = (alturaFrancisco - alturaSara) / (crescimentoSara - crescimentoFrancisco);
let resultado = anos + 1;
console.log(anos)
console.log("Sara levará " + resultado + " anos para ser maior que Francisco.");

console.log("\n-------------ex 09-------------\n");



/* ex 09 : Faça um algoritmo que efetue o cálculo do salário líquido de um professor. As
informações fornecidas serão: valor da hora aula, número de aulas lecionadas no
mês e percentual de desconto do INSS. Imprima na tela o salário líquido final. */

// Entrada de dados
let valorHora = Number(prompt("Digite o valor da hora aula: "));
let numeroAulas = Number(prompt("Digite o número de aulas no mês: "));
let percentualINSS = Number(prompt("Digite o percentual de desconto do INSS (%): "));

// Processamento
let salarioBruto = valorHora * numeroAulas;
let descontoINSS = salarioBruto * (percentualINSS / 100);
let salarioLiquido = salarioBruto - descontoINSS;

// Saída
console.log("\nSalário Bruto: R$ " + salarioBruto.toFixed(2));
console.log("Desconto INSS: R$ " + descontoINSS.toFixed(2));
console.log("Salário Líquido: R$ " + salarioLiquido.toFixed(2));

console.log("\n-------------ex 10-------------\n");

/* ex 10: Faça um algoritmo que calcule a quantidade de litros de combustível gastos em
uma viagem, sabendo que o carro faz 12km com um litro. Deve-se fornecer ao usuário o tempo que será gasto na viagem a sua velocidade média, distância
percorrida e a quantidade de litros utilizados para fazer a viagem.
Fórmula: distância = tempo x velocidade.
litros usados = distância / 12. */

// Entrada
let tempo = Number(prompt("Digite o tempo da viagem (em horas): "));
let velocidade = Number(prompt("Digite a velocidade média (km/h): "));

// Processamento
let distancia = tempo * velocidade;
let litrosUsados = distancia / 12;

// Saída
console.log("\nDistância percorrida: " + distancia.toFixed(2) + " km");
console.log("Litros de combustível gastos: " + litrosUsados.toFixed(2) + " litros");

console.log("\n-------------------------------\n");