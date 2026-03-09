const faturamentoDiario = [
    100, 0, 0, 1500, 2090, 0, 950, 3100, 0, 30, 210
 
];

function analisarFaturamento(vetor) {
   
    const diasComFaturamento = vetor.filter(valor => valor > 0);

    if (diasComFaturamento.length === 0) return "Faturamento zero.";

   
    const menorValor = Math.min(...diasComFaturamento);
    const maiorValor = Math.max(...diasComFaturamento);

   
    const somaTotal = diasComFaturamento.reduce((acumulador, valorAtual) => acumulador + valorAtual, 0);
    const mediaAnual = somaTotal / diasComFaturamento.length;

   
    const diasAcimaDaMedia = diasComFaturamento.filter(valor => valor > mediaAnual).length;

    return {
        menorValor,
        maiorValor,
        diasAcimaDaMedia,
        mediaCalculada: mediaAnual.toFixed(2)
    };
}

const resultado = analisarFaturamento(faturamentoDiario);

console.log(`Menor faturamento: R$ ${resultado.menorValor}`);
console.log(`Maior faturamento: R$ ${resultado.maiorValor}`);
console.log(`Dias acima da média: ${resultado.diasAcimaDaMedia}`);
