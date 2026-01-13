import entradaDoUsuario from 'readline-sync';
import questoes from './colecao-de-dados.js';
import selecionaQuestoesAleatorias from './selecionaQuestoesAleatorias.js';
import exibePergunta from './exibePergunta.js';
import exibeResultado from './exibeResultado.js';



const questoesSelecionadas = selecionaQuestoesAleatorias(questoes);

console.log("----------Quiz de Fatos Históricos----------");
console.log("Seja Bem-vindo jogador(a)!");
console.log('\n')


const playerName = entradaDoUsuario.question('Digite seu nome: ');
console.log('\n')

const resultadoDasPerguntas = exibePergunta(questoesSelecionadas);

console.log(`Jogador(a): ${playerName}`);
console.log(`Pontuacao final: ${resultadoDasPerguntas} acertos`);
const resultadoDoQuiz = exibeResultado(resultadoDasPerguntas);