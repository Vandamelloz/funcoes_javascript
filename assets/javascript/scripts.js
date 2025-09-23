// function saudacao(nome){
//     return "Olá" + ","+ nome + "!"
// }
// console.log(saudacao("Maria"))
// // Função template: uma forma mais simples de concatenar strings
// function saudacaoTemplate(nome){
//     return `Olá, ${nome}!`

// }
// console.log(saudacaoTemplate("João"))

// //Arrow function
// const somar= (a, b) => {
//     return a+ b
// }
// console.log(somar(20, 80))
// //Arrow function como return implicito

// // const somarArrow= (a,b) => a+b
// // console.log(somarArrow(120, 90))
// // function ola() {alert("Olá, mundo")}
// // //Funções nativas de interação com o usuário 

// // function entrada(){prompt("Digite seu nome: ")}
// // console.log(entrada())

// // //confirm=> Retorna true ou false
// // function confirma() {confirm("Deseja realmente acessar o site? ")}
// // console.log(confirma())

// // const confirma= () =>{
// //     var r= confirm("Tem certeza disso? ")
// //     console.log(r ? "Usuário confirmou" : "Usuário cancelou") //Operador ternário só irá funcionar quando houver apenas 2 condições
// // //     let nota = 85;
// // //ternário aninhado equivalente a uma cadeia de if, else if e else 
// // // let resultado = nota >= 90 ? "A"
// // //               : nota >= 80 ? "B"
// // //               : nota >= 70 ? "C"
// // //               : nota >= 60 ? "D"
// // //               : "F";

// // // console.log(resultado); // B

// // }
// // confirma()
// // function entrada (){
// //     var n= prompt("O que você deseja incluir? " )
// //     console.log(n + " adicionado")
// // }
// // entrada()

// //Arrays
// let frutas= ["Maça", "Banana", "Uva", "Goiaba"]
// console.log(frutas[3])
// console.log(frutas.length)

// //MAP- percorre o array e retorna um novo elemento
// const frutasMaiusculas = frutas.map(fruit => fruit.toUpperCase(frutas))
// const frutasMinusculas =frutas.map(fruit => fruit.toLowerCase(frutas))
// console.log(frutasMaiusculas)
// console.log(frutasMinusculas)

// //spread(...) - acrescenta elemntos do array 

// const frutasSpread= [...frutas, "Laranja", "Ameixa"]
// console.log(frutasSpread)

// //indexOf- retorna o índice do elemento
// console.log(frutas.indexOf("Goiaba"))
// document.write(frutas) //aparece na página web 
// for(let i=1; i<frutas.length; i++){
//     console.log(frutas[i])
//     // document.write(frutas[i]+ "-")
// }
// //forEach- percorre o array e executa uma função para cada eleemento
// frutas.forEach((valor, indice) => {
//     console.log(`ìndice: ${indice}, valor: ${valor}`)
// })
// function inverterArray(array){
//     return array.slice().reverse()
// }
// console.log(inverterArray(frutas))
// //filter- filtra os elemntos do array com base em uma condição
// const numeros=[1, 2, 3, 59, 78]
// const numerosPares= numeros.filter(num=> num%2==0)
// console.log(numerosPares)

//obejtos
let Pessoa ={
 nome:["Vanderléia", "Mello"],
 idade:"20",
 cidade:"Conquista",
 olhos: ["preto", "castanho"],
 caracteristicas: {
    altura: 1.70,
    peso: 70.2

 },
  Oi(){
    return 'Estuda no senai'
 }
//  cp: "45061-808"
}
// console.log(Pessoa.idade)
// //percorrer todas as informações do objeto
// console.log("Propriedades do objeto: ")
// for(let chave in Pessoa){
//     console.log(`${chave}`)
// }
console.log(Pessoa.Oi())
console.log("Nome: "+ Pessoa.nome[0])
console.log("Sobrenome: "+Pessoa.nome[1])
console.log("Altura: "+Pessoa.caracteristicas.altura)
console.log("Cor dos olhos: "+Pessoa.olhos[0])
console.log("Cor primária dos olhos: " + Pessoa.olhos[1])

