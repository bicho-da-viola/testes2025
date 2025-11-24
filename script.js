// CONSTANTES (VARIÁVEIS)
const turnOn = document.getElementById('turnOn')
const turnOff = document.getElementById('turnOff')
const lamp = document.getElementById('lamp')

//FUNÇÕES
function isLampBroken(){
    return lamp.src.indexOf('quebrada') > -1
}

function lampOn(){
    if(!isLampBroken ()){
        lamp.src = './img/lampada_acessa.jpg'
    }
}

function lampOff(){
    if(!isLampBroken()){
        lamp.src = './img/lampada_apagada.jpg'
    }
}

function lampBroken(){
    lamp.src = './img/lampada_quebrada.jpg'
}

//ESCUTAS PARA AÇÃO (addEventListener)

turnOn.addEventListener('click', lampOn)
turnOff.addEventListener('click', lampOff)
lamp.addEventListener('mouseover', lampOn)
lamp.addEventListener('mouseout', lampOff)
lamp.addEventListener('dblclick', lampBroken)

/*
    Esse projeto é muito interessante, para evolução e 
    forma de pensar, pricipalmente que sou um iniciante
    na área de programação. Iniciando meus estudos em 
    novembro de 2025, conclui algumas coisas neste projeto.
    Que são elas:
    - Trabalhar com addEventListener() - Claro que preciso
    acessar a documentação da linguagem para saber o que usar
    de acordo com a demanda.
    - Raciocínio Lógico - Como passar o raciocínio para o projeto
    usando linguagem de programção (JavaScript). Como fazer o
    efeito de "lâmpada acessa", "lâmpada apagada" e "lâmpada
    quebrada" e como deixar as funções desabilitadas após
    a função "lâmpada quebrada" estiver ativa!
 
*/
