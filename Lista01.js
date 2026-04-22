
const prompt = require('prompt-sync')();


let num = Number(prompt("Digite um número: "));

if (num > 0) {
    console.log("O número é positivo.");
} else if (num < 0) {
    console.log("O número é negativo.");
} else {
    console.log("O número é zero.");
}


//ex 02: Peça a idade de uma pessoa e informe se ela é maior ou menor de idade. 
let idade = Number(prompt("Digite a idade da pessoa: "));

if (idade >= 18) {
    console.log("A pessoa é maior de idade.");
} else {
    console.log("A pessoa é menor de idade.");
}



//ex 03: Receba dois números e mostre qual deles é o maior. 

let num1 = Number(prompt("Digite o primeiro número: "));
let num2 = Number(prompt("Digite o segundo número: "));

if (num1 > num2) {
    console.log("O primeiro número é maior.");
} else if (num2 > num1) {
    console.log("O segundo número é maior.");
} else {
    console.log("Os números são iguais.");
}



//ex 04: Receba um número e verifique se ele é par ou ímpar. 
let numero = Number(prompt("Digite um número: "));

if (numero % 2 === 0) {
    console.log("O número é par.");
} else {
    console.log("O número é ímpar.");
}



//ex 05: Receba a nota de um aluno (0 a 10) e informe se ele está aprovado ou reprovado (média 6). 
let nota = Number(prompt("Digite a nota do aluno (0 a 10): "));

if (nota >= 6) {
    console.log("O aluno está aprovado.");
} else {
    console.log("O aluno está reprovado.");
}



//ex 06: Receba dois números e uma operação (+, -, *, /) e mostre o resultado correspondente. 
let numero1 = Number(prompt("Digite o primeiro número: "));
let numero2 = Number(prompt("Digite o segundo número: "));
let operacao = prompt("Digite a operação (+, -, *, /): ");

let resultado;

if (operacao === "+") {
    resultado = numero1 + numero2;
} else if (operacao === "-") {
    resultado = numero1 - numero2;
} else if (operacao === "*") {
    resultado = numero1 * numero2;
} else if (operacao === "/") {
    if (numero2 !== 0) {
        resultado = numero1 / numero2;
    } else {
        console.log("Erro: Divisão por zero não é permitida.");
        resultado = null;
    }
} else {
    console.log("Operação inválida.");
    resultado = null;
}

if (resultado !== null) {
    console.log(`O resultado da operação é: ${resultado}`);
}



//ex 07: Peça o salário de um funcionário e informe se ele deve pagar imposto (salários acima de 3000 pagam).
let salario = Number(prompt("Digite o salário do funcionário: "));

if (salario > 3000) {
    console.log("O funcionário deve pagar imposto.");
} else {
    console.log("O funcionário não deve pagar imposto.");
}



//ex 08: Receba três números e mostre qual é o maior entre eles. 
let n1 = Number(prompt("Digite o primeiro número: "));
let n2 = Number(prompt("Digite o segundo número: "));
let n3 = Number(prompt("Digite o terceiro número: "));

let maior;

if (n1 >= n2 && n1 >= n3) {
    maior = n1;
} else if (n2 >= n1 && n2 >= n3) {
    maior = n2;
} else {
    maior = n3;
}

console.log(`O maior número é: ${maior}`);



//ex 09: Receba a altura e o peso de uma pessoa e calcule o IMC, informando em qual faixa ela está. 
let altura = Number(prompt("Digite a altura da pessoa (em metros): "));
let peso = Number(prompt("Digite o peso da pessoa (em quilogramas): "));

let imc = peso / (altura * altura);
console.log(`O IMC da pessoa é: ${imc.toFixed(2)}`);

if (imc < 18.5) {
    console.log("A pessoa está abaixo do peso.");
} else if (imc < 25) {
    console.log("A pessoa está com peso normal.");
} else if (imc < 30) {
    console.log("A pessoa está com sobrepeso.");
} else {
    console.log("A pessoa está com obesidade.");
}




//ex 10: Receba o ano de nascimento e informe se a pessoa pode votar (considerando idade mínima de 16 anos).
let anoNascimento = Number(prompt("Digite o ano de nascimento: "));
let minha_idade = 2023 - anoNascimento;

if (minha_idade >= 16) {
    console.log("A pessoa pode votar.");
} else {
    console.log("A pessoa não pode votar.");
}



//ex 11: Receba o preço de um produto e aplique desconto:  acima de 100 reais → 10%  abaixo disso → 5%
let preco = Number(prompt("Digite o preço do produto: ")); 
let precoFinal;

if (preco > 100) {
    precoFinal = preco * 0.9; // Aplica desconto de 10%
} else {
    precoFinal = preco * 0.95; // Aplica desconto de 5%
}

console.log(`O preço final do produto é: R$ ${precoFinal.toFixed(2)}`);



//ex 12: Receba três lados de um triângulo e informe se ele é: equilátero  isósceles  escaleno
let lado1 = Number(prompt("Digite o primeiro lado do triângulo: "));
let lado2 = Number(prompt("Digite o segundo lado do triângulo: "));
let lado3 = Number(prompt("Digite o terceiro lado do triângulo: "));

if (lado1 === lado2 && lado2 === lado3) {
    console.log("O triângulo é equilátero.");
} else if (lado1 === lado2 || lado1 === lado3 || lado2 === lado3) {
    console.log("O triângulo é isósceles.");
} else {
    console.log("O triângulo é escaleno.");
}



//ex 13: Receba um número e informe se ele é múltiplo de 3, de 5 ou de ambos.
let numeroMultiplo = Number(prompt("Digite um número: "));

if (numeroMultiplo % 3 === 0 && numeroMultiplo % 5 === 0) {
    console.log("O número é múltiplo de 3 e de 5.");
} else if (numeroMultiplo % 3 === 0) {
    console.log("O número é múltiplo de 3.");
} else if (numeroMultiplo % 5 === 0) {
    console.log("O número é múltiplo de 5.");
} else {
    console.log("O número não é múltiplo de 3 nem de 5.");
}



//ex 14: Receba o salário e o tempo de empresa (em anos).  Aplique aumento: acima de 5 anos → 10%  entre 2 e 5 anos → 5%  menos de 2 anos → sem aumento

let salarioAtual = Number(prompt("Digite o salário atual: "));
let tempoEmpresa = Number(prompt("Digite o tempo de empresa (em anos): ")); 
let salarioAjustado;

if (tempoEmpresa > 5) {
    salarioAjustado = salarioAtual * 1.1; // Aplica aumento de 10%
} else if (tempoEmpresa >= 2 && tempoEmpresa <= 5) {
    salarioAjustado = salarioAtual * 1.05; // Aplica aumento de 5%
} else {
    salarioAjustado = salarioAtual; // Sem aumento
}

console.log(`O salário ajustado é: R$ ${salarioAjustado.toFixed(2)}`);



//ex 15: Receba um número e verifique se ele está dentro de um intervalo (entre 10 e 50).
let numeroIntervalo = Number(prompt("Digite um número: "));

if (numeroIntervalo >= 10 && numeroIntervalo <= 50) {
    console.log("O número está dentro do intervalo (10 a 50).");
} else {
    console.log("O número está fora do intervalo (10 a 50).");
}



//ex 16: Receba o valor de uma compra e a forma de pagamento: à vista → 10% de desconto  cartão → preço normal  parcelado → acréscimo de 10%
let valorCompra = Number(prompt("Digite o valor da compra:"));

let formaPagamento = Number(
  prompt(
    "Escolha a forma de pagamento:\n1 - À vista (10% desconto)\n2 - Cartão (preço normal)\n3 - Parcelado (10% acréscimo)"
  )
);

let valorFinal = 0;

if (formaPagamento === 1) {
  valorFinal = valorCompra * 0.9;
} else if (formaPagamento === 2) {
  valorFinal = valorCompra;
} else if (formaPagamento === 3) {
  valorFinal = valorCompra * 1.1;
} else {
  console.log("Opção inválida.");
}

if (formaPagamento >= 1 && formaPagamento <= 3) {
  console.log("Valor final: R$ " + valorFinal.toFixed(2));
}





// Entrada de dados
let nome = prompt("Digite o nome do funcionário:");
let salarioBase = Number(prompt("Digite o salário base:"));
let porcentagemBonus = Number(prompt("Digite o bônus (%):"));

let bonus;
if(porcentagemBonus >= 30){
    bonus = salarioBase * 0.3; // Limita o bônus a 30% do salário base
    // adicionar mais 20% ao bônus
    bonus += salarioBase * 0.2; // Adiciona mais 20% do salário base ao bônus
    
}else{
    bonus = salarioBase * (porcentagemBonus / 100); // Calcula o bônus normalmente
}
// Cálculo do bônus



// Cálculo do salário final
let salarioFinal = salarioBase + bonus;

// Saída no console
console.log("=== Resultado ===");
console.log("Funcionário:", nome);
console.log("Bônus:", bonus.toFixed(2));
console.log("Salário final:", salarioFinal.toFixed(2));




// Lista 02

let valor = 80;
let desconto;
let valorFinall;

if (valor > 100) {
    desconto = valor * 0.10;
} else if (valor >= 50 && valor <= 100) {
    desconto = valor * 0.05;
} else {
    desconto = 0;
}

valorFinall = valor - desconto;

console.log("Valor final:", valorFinal);


let numero8 = 12;

if (numero8 % 2 === 0 && numero8 % 3 === 0) {
    console.log("Divisível por 2 e por 3");
} else if (numero8 % 2 === 0) {
    console.log("Divisível apenas por 2");
} else if (numero8 % 3 === 0) {
    console.log("Divisível apenas por 3");
} else {
    console.log("Não é divisível por 2 nem por 3");
}


let salarios = 2000;
let gasto = 1800;

if (gasto > salario) {
    console.log("Endividado");
    console.log("Faltam:", gasto - salarios);
} else if (gasto === salarios) {
    console.log("Sem sobra");
} else {
    console.log("Com sobra");
    console.log("Sobra:", salarios - gasto);
}
 let numero9 = 15;

 if (numero9 >= 25){
    console.log("huy8h8y8h8y8y8")
 }else {
    console.log()
}