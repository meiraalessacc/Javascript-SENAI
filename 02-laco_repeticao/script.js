//EXERCÍCIO 1 - contagem crescente e decrescente
console.log("Números de 1 a 10")
for(let i=0;i<10;i++){
    console.log(i+1);
}
console.log("\n")
console.log("Números de 10 a 1")
for(let i=10;i>0;i--){
    console.log(i);
}
console.log("\n")
//EXERCÍCIO 2 - Tabuada Dinâmica
let n=5;
let tab;
console.log("Tabuada dinámica do número "+n)
console.log("\n")
for(let i=1;i<11;i++){
    tab=n*i;
    console.log(n+"X"+i+"="+tab);
}
console.log("\n")
// EXERCÍCIO 3 - Soma de números
let cont=1;
let soma=0;
while(cont<=100){
soma=soma+cont;
cont ++;
}
console.log("Soma de todos os números de 1 a 100")
console.log("O resultado da soma é:"+soma);
console.log("\n")

//EXERCÍCIO 4 - Filtrando números pares 
console.log("Números pares de 1 a 20")
console.log("\n")
for(let i =1;i<=20;i++){
    if(i%2==0){
        console.log("O Número "+i+" é par");
    }else{
    }
}