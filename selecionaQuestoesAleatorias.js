function selecionaQuestoesAleatorias (questoes) {
    let dados = questoes;
    let listaDeIds = [];
    let questoesSelecionadas = [];

    // Minha solução para selecionar as 10 questoes aleatorias.
    // Se resume a criar uma lista com 10 numeros aleatorios entre 1 e 30 e depois relacionar esses numeros com a lista de questões.
    
    
    // codigo para gerar os 10 numeros aleatórios sem repetição.
    while(listaDeIds.length < 10) {
        let idAtual = (Math.floor(Math.random() * 30) + 1);
        
        if (listaDeIds.includes(idAtual)) {
            continue;
        }else {
         listaDeIds.push(idAtual);
        }

    }

    // codigo que usa os numeros aleatorios e os relaciona a sua respectiva questão no arquivo de dados. Por fim incere tudo em um array.
    for(let index = 0; index < listaDeIds.length; index++) {
        //console.log(listaDeIds[index]) conferindo se o index tem o mesmo do id do arquivo de dados
        questoesSelecionadas.push(dados[listaDeIds[index]-1]);
    }


    return questoesSelecionadas;
}

export default selecionaQuestoesAleatorias;