import entradaDeDados from 'readline-sync';
import questoes from './colecao-de-dados.js';
import selecionaQuestoesAleatorias from './selecionaQuestoesAleatorias.js';
import exibePergunta from './exibePergunta.js';



const questoesSelecionadas = selecionaQuestoesAleatorias(questoes);

//console.log("----------Quiz de Fatos Históricos----------");
//console.log("Seja Bem-vindo jogador(a)!");

//const playerName = entradaDeDados.question('Digite seu nome: ');

const resultadoDasPerguntas = exibePergunta(questoesSelecionadas);
//const resultadoDoQuiz = exibeResultado(resultadoDasPerguntas);


console.log("Quantidade de acertos: " + resultadoDasPerguntas)