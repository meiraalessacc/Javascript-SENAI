//Verificador de números

let n = 5;
let cliente = "Avista";
let desconto = 0;
let semaforo = "Verde";
semaforo = semaforo.toUpperCase();

let valor = 100;
if (n > 0) {
    console.log("Número positivo");
} else if (n < 0) {
    console.log("Número negativo");
} else {
    console.log("Número é igual a zero");
}

// Par ou impar
if (n % 2 == 0) {
    console.log("Número par");
} else {
    console.log("Número impar");
}

//Sistema de notas

if (n >= 9) {
    console.log("Excelente");
} else if (n < 8.9 && n >= 7) {
    console.loog("Bom");
} else if (n <= 6.9 && n >= 5) {
    console.log("Recuperação");
} else {
    console.log("Reprovado");
}
// calculo de desconto com if else 
if(cliente=="VIP"){
      desconto = valor - ((valor * 20) / 100);
        console.log(desconto);
}else if (cliente=="Avista"){
      desconto = valor - ((valor * 10) / 100);
        console.log(desconto);
}else{
    console.log(valor);
}

// Calculo de desconto com switch case e sem função 
switch (cliente) {
    case "VIP":
        desconto = valor - ((valor * 20) / 100);
        console.log(desconto)
        break;
    case "vip":
        desconto = valor - ((valor * 20) / 100);
        console.log(desconto)
        break;
    case "Vip":
        desconto = valor - ((valor * 20) / 100);
        console.log(desconto)
        break;
    case "AVISTA":
        desconto = valor - ((valor * 10) / 100);
        console.log(desconto)
        break;
    case "avista":
        desconto = valor - ((valor * 10) / 100);
        console.log(desconto)
        break;
    case "Avista":
        desconto = valor - ((valor * 10) / 100);
        console.log(desconto)
        break;
    default:
        console.log(valor);
}

//Simulação semáforo com switch case e função

switch (semaforo) {
    case "VERDE":
        console.log("Siga");
        break;
    case "AMARELO":
        console.log("Atenção");
        break;
    case "VERMELHO":
        console.log("Pare");
        break;
    default:
        console.log("Cor inválida");
}
