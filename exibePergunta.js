import entradaDoUsuario from 'readline-sync';

function exibePergunta(questoesSelecionadas) {
    let quantidadeDeAcertos = 0;
    let contador = 1;

    for (let questao of questoesSelecionadas) {
        console.log(`${contador}: ${questao.pergunta}`);
        let entrada = entradaDoUsuario.question("Digite a resposta (ano): ");
        if (entrada == questao.resposta) {
            quantidadeDeAcertos++;
            console.log("Resposta correta!");
        } else {
            console.log("Resposta errada!");
        }
        contador++
        console.log('\n')
    }
    return quantidadeDeAcertos;
}



export default exibePergunta; 