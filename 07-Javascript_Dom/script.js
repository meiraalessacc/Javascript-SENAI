const corpo=document.body
const h1 = document.querySelector("h1")
const h2 = document.querySelector("h2")
const p=document.querySelector("p")
const classe=document.querySelector(".classe")
const classeH1=document.querySelector(".classe.h1")
let mudaTema=false
const tema=()=>{
    if(mudaTema){
     corpo.style.backgroundColor="white"
    }else{
corpo.style.backgroundColor="blue"
    }
    mudaTema = !mudaTema
}

let mudaCor=false

const corFonte=()=>{
    if(mudaCor){
     h1.style.color="black"
    h2.style.color="black"
    p.style.color="black"   
    }else{
    h1.style.color="pink"
    h2.style.color="green"
    p.style.color="yellow"
    }
    mudaCor =! mudaCor

}
let mudaFonte
const tamanhoFonte=()=>{
    if(mudaFonte){
    h1.style.fontSize="15px"
    h2.style.fontSize="15px"
    p.style.fontSize="15px"
    }else{
    h1.style.fontSize="55px"
    h2.style.fontSize="35px"
    p.style.fontSize="25px"
    }
    mudaFonte=!mudaFonte
}
let mudaDiv=false
const fundoDiv=()=>{
    if(mudaDiv){
    classe.style.backgroundColor="White"
    }else{
classe.style.backgroundColor="SkyBlue"
    }
    mudaDiv=!mudaDiv

}
let alteraTitulo=false
const titulo=()=>{
    if(alteraTitulo){
        h1.innerText="Titulo"
}else{
     h1.innerText="Titulo alterado"
}
alteraTitulo=!alteraTitulo
}
let alteraTexto=false
const texto=()=>{
    if(alteraTexto){
         p.innerText="Texto "
}else{
     p.innerText="Texto alterado"
}
alteraTexto =! alteraTexto
alteraTitulo=!alteraTitulo
}
   

let temaNoturno=false
const noturno=()=>{
    if(temaNoturno){
    corpo.style.backgroundColor="White"
    h1.style.color="black"
    h2.style.color="black"
    p.style.color="black"
    }else{
    corpo.style.backgroundColor="black"
    h1.style.color="white"
    h2.style.color="white"
    p.style.color="white"
    }
    temaNoturno =! temaNoturno


}