const botao = document.getElementById('botao')

function trocar(){
    lamp.src= './img/botafogo.jpg'
}

function chris(){
    lamp.src= './img/chris.jpg'
}

botao.addEventListener('click', trocar)
botao.addEventListener('mouseover', chris)
botao.addEventListener('mouseout', lampOff)