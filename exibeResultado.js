function exibeResultado(quantidadeDeAcertos)
{
    if (quantidadeDeAcertos <= 3){
            return console.log(`OH NÃO! Tente mais uma vez.`);
    
    } else if (quantidadeDeAcertos > 3  && quantidadeDeAcertos <= 6) {
            return console.log(`BOM TRABALHO! Pratique um pouco mais.`);

    } else if (quantidadeDeAcertos > 6  && quantidadeDeAcertos <= 9) {
            return console.log(`MUITO BOM! Você acertou a maioria.`);

    } else {
            return console.log(`EXCELENTE! Você é um verdadeiro expert.`);
    }

 }

export default exibeResultado;