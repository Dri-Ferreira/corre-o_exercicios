const prompt = require('prompt-sync')();
let maior = 0;

for (let i = 1; i <= 5; i++) {
    let num = Number(prompt("Digite um número: "));
    
    if (i === 1) {
        maior = num;
    } else if (num > maior) {
        maior = num;
    }
}

console.log("Maior número: " + maior);