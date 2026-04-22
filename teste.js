// Francisco: 1.50m (cresce 2cm/ano) | Sara: 1.10m (cresce 3cm/ano)
// Diferença inicial: 40cm. Diferença de crescimento: 1cm/ano.
const prompt = require('prompt-sync')();
let anosParaIgualar = (1.50 - 1.10) / (0.03 - 0.02);

console.log("Francisco tem 1.50m e Sara 1.10m.\nSara cresce mais rápido e levará " + anosParaIgualar + " anos para alcançar Francisco.");