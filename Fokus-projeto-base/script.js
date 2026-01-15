const html = document.querySelector('html');
const focoBt = document.querySelector('.app__card-button--foco');
const curtoBt = document.querySelector('.app__card-button--curto');
const longoBt = document.querySelector('.app__card-button--longo');
const botaoIniciar = document.querySelector('.app__card-primary-button');
const logo =document.querySelector('.app__image');
const iconemusica = document.querySelector('.app__card-primary-butto-icon')
const titulo = document.querySelector('.app__title');
const botoes = document.querySelectorAll('.app__card-button');
const displayTempo = document.querySelector('#timer');
const musicafocoinput =document.querySelector('#alternar-musica');
const iniciarOuPausarBt =document.querySelector('#start-pause span');


const musica = new Audio('/sons/luna-rise-part-one.mp3');
const beep = new Audio('/sons/beep.mp3');
const pausemusic = new Audio('/sons/pause.mp3');
const playmusic= new Audio('/sons/play.wav')
let tempodecorridoemsegundos= 10;
const duracaoFoco = 1500; 
const duracaoDescansoCurto = 300; 
const duracaoDescansoLongo = 900; 
musica.loop=true;
let intervaloid;


musicafocoinput.addEventListener('change',()=>{
    if (musica.paused){
        musica.play()
    }else{
musica.pause()
    }
})

focoBt.addEventListener('click', ()=> {
    tempodecorridoemsegundos = duracaoFoco;
    alterarcontexto('foco')
    focoBt.classList.add('active')
})
curtoBt.addEventListener('click', ()=>{
    tempodecorridoemsegundos = duracaoDescansoCurto;
   alterarcontexto('descanso-curto')
  curtoBt.classList.add('active')
})
longoBt.addEventListener('click', ()=>{
    tempodecorridoemsegundos = duracaoDescansoLongo;
alterarcontexto('descanso-longo')
longoBt.classList.add('active')
})

function alterarcontexto(contexto){
    mostrartempo()
    botoes.forEach(function (contexto){
        contexto.classList.remove('active')
    })
    html.setAttribute('data-contexto', contexto);
    logo.setAttribute('src',`./imagens/${contexto}.png`)
    switch (contexto) {
        case "foco":
            titulo.innerHTML = `
            Otimize sua produtividade,<br>
                <strong class="app__title-strong">mergulhe no que importa.</strong>
            `
            break;
    case "descanso-curto":
    titulo.innerHTML = `
    Que tal dar uma respirada?<br> <strong class="app__title-strong"> Faça uma pausa curta!</strong>
    `
       break;
       case "descanso-longo":
        titulo.innerHTML = `
        Hora de voltar à superfície.
<br> <strong class="app__title-strong">Faça uma pausa longa.</strong>`
break;
default:
    break;
    }
}

const temporizador = () =>{
    if(tempodecorridoemsegundos<=0){
       beep.play()
        alert('tempo finalizado');
        const focoAtivo= html.getAttribute('data-contexto')=='foco'
        if(focoAtivo){
            const evento = new CustomEvent('FocoFinalizado')
            document.dispatchEvent(evento)
        }
        zerar()
        return
    }
    tempodecorridoemsegundos -=1;
   mostrartempo()
}
botaoIniciar.addEventListener('click', iniciarouPausar)

function iniciarouPausar(){
    if (intervaloid){
pausemusic.play()
        zerar()
        return

       }else

playmusic.play()
       intervaloid= setInterval(temporizador, 1000)
       iniciarOuPausarBt.textContent= "pausar"
       iconemusica.setAttribute('src', './imagens/pause.png')
}
function zerar(){
    clearInterval(intervaloid)
    intervaloid = null
    iniciarOuPausarBt.textContent="Comecar"
    iconemusica.setAttribute('src','./imagens/play_arrow.png')
}
function mostrartempo(){
    const tempo = new Date(tempodecorridoemsegundos * 1000);
    const tempoformatado= tempo.toLocaleTimeString('pt-br', {minute:'2-digit',second:'2-digit'})
    displayTempo.innerHTML=`${tempoformatado}`
}
mostrartempo()