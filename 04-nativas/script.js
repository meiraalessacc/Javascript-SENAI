/*const ano=()=>{
    let y=prompt("Em que ano você nasceu?");
    return y;
}
console.log(ano());

const confirmar=()=>{
    let c=confirm("Você deseja confirmar?");
    return c ? "Solicitação realizada com sucesso":"Operação cancelada";
}
console.log(confirmar());*/

//EXERCÍCIO - Lista de produtos
let produtos = [];

const produto=()=>{
    let cont;
do{
let prod=prompt("Informe um produto:");
        produtos.push(prod);
     cont=confirm("Deseja adicionar mais um produto?");
} while(cont==true){
        return produtos;
    }
    
}
console.log(produto());

