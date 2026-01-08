let alunoSenai={
    nome:'João',
    cidade:'Conquista',
    olhos:['preto','verde'],
    caracteristicas:{
        peso:80,
        altura:1.72
    },
    oi(){
        return 'Estuda no SENAI'
    }
}
console.log(`${alunoSenai.nome} mora em ${alunoSenai.cidade} tem olhos ${alunoSenai.olhos[1]} com peso de ${alunoSenai.caracteristicas.peso}kg ${alunoSenai.oi()}`)