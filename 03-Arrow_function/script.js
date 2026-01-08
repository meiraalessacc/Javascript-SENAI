//EXERCÍCIO 1 - saudação personalizada
const saudacao = (nome) => console.log(`Olá ${nome}! Seja bem vindo(a)`);
saudacao("Ana")
//EXERCÍCIO 2 - conversor temperatura
const converterCelsiusParaFahrenheit = (temperatura) => {return (temperatura*1.8)+32 }
console.log(converterCelsiusParaFahrenheit(32))

//EXERCÍCIO 3 - verificador de maior idade
const maiorIdade=(ano)=>{
    return 2026-ano>=18?"True":"False"
}
console.log(maiorIdade(2006))

//EXERCÍCIO 4 - Calculadora média
const media = (n1,n2,n3) =>{ 
    return (n1+n2+n3)/3;
};
console.log(`A média foi de ${media(7,7,7)}`)
// EXERCÍCIO 5 - Calculadora de desconto 

const desconto=(original,desc)=> {
    const valorDesc=original*(desc/100); 
    const valorFinal=original-valorDesc;
    console.log(`O preço final de  R$ ${original} com ${desc}% é R$ ${valorFinal}`) }
desconto(100,20)
