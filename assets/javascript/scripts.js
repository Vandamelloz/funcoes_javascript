function saudacao(nome){
    return "Olá" + ","+ nome + "!"
}
console.log(saudacao("Maria"))
// Função template: uma forma mais simples de concatenar strings
function saudacaoTemplate(nome){
    return `Olá, ${nome}!`

}
console.log(saudacaoTemplate("João"))

//Arrow function
const somar= (a, b) => {
    return a+ b
}
console.log(somar(20, 80))
//Arrow function como return implicito

const somarArrow= (a,b) => a+b
console.log(somarArrow(120, 90))
