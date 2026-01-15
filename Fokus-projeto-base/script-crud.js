const btnadicionartarefa =document.querySelector('.app__button--add-task');
const formadicionarTarefa = document.querySelector('.app__form-add-task');
const textarea = document.querySelector('.app__form-textarea');
const ulTarefas =document.querySelector('.app__section-task-list')

const btnRemoverConcluidas=document.querySelector('#btn-remover-concluidas')
const btnRemoverTodas=document.querySelector('#btn-remover-todas')

let tarefas= JSON.parse(localStorage.getItem('tarefas'))|| []
let tarefaselecionada=null;
let liTarefaselecionada=null;
function atualizarTarefas(){
    localStorage.setItem('tarefas', JSON.stringify(tarefas))
}

function criarElementoTarefa(tarefa){
const li= document.createElement('li');
li.classList.add('app__section-task-list-item')
const svg= document.createElement('svg')
svg.innerHTML = `
    <svg class="app__section-task-icon-status" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="12" cy="12" r="12" fill="#FFF"></circle>
            <path d="M9 16.1719L19.5938 5.57812L21 6.98438L9 18.9844L3.42188 13.4062L4.82812 12L9 16.1719Z" fill="#01080E"></path>
        </svg>
`
const paragrafo= document.createElement('p')
paragrafo.classList.add('app__section-task-list-item-description')
paragrafo.textContent= tarefa.descricao
const paragrafoDescricaoTarefa= document.querySelector('.app__section-active-task-description')

const botao= document.createElement('button')
botao.classList.add('app_button-edit')


const imagemdobotao=document.createElement('img')
imagemdobotao.setAttribute('src','/imagens/edit.png')

botao.onclick =()=>{
const novadescricao= prompt("Qual o novo Nome da tarefa ?")
if(novadescricao){
    paragrafo.textContent=novadescricao
    tarefa.descricao=novadescricao
    atualizarTarefas()
}
}

botao.append(imagemdobotao)
li.append(svg)
li.append(paragrafo)
li.append(botao)

if(tarefa.completa){
    li.classList.add('app__section-task-list-item-complete')
botao.setAttribute('disabled','disabled')
}else{
li.onclick=()=>{
    document.querySelectorAll('.app__section-task-list-item-active').forEach(elemento=>{
        elemento.classList.remove('app__section-task-list-item-active')
        
          })
    if(tarefaselecionada==tarefa){
        paragrafoDescricaoTarefa.textContent=''
        tarefaselecionada=null
        liTarefaselecionada=null
        return
    }
    tarefaselecionada=tarefa
    liTarefaselecionada=li
    paragrafoDescricaoTarefa.textContent=tarefa.descricao
 
    li.classList.add('app__section-task-list-item-active')
}}

return li;
}



btnadicionartarefa.addEventListener('click', ()=>{
formadicionarTarefa.classList.toggle('hidden')
})

formadicionarTarefa.addEventListener('submit', (evento)=>{
evento.preventDefault();
const tarefa={
    descricao:textarea.value
}
tarefas.push(tarefa)
const elementoTarefa = criarElementoTarefa(tarefa)
ulTarefas.append(elementoTarefa)
atualizarTarefas()
textarea.value='';
formadicionarTarefa.classList.add('hidden')
})

tarefas.forEach(tarefa => {
    const elementoTarefa=   criarElementoTarefa(tarefa)
    
ulTarefas.append(elementoTarefa)    
});

document.addEventListener('FocoFinalizado',()=>{
    if(tarefaselecionada && liTarefaselecionada){
liTarefaselecionada.classList.remove('app__section-task-list-item-active')
liTarefaselecionada.classList.add('app__section-task-list-item-complete')
liTarefaselecionada.querySelector('button').setAttribute('disabled','disabled')
tarefaselecionada.completa=true
atualizarTarefas()
    }
})

const removerTarefas= (somenteCompletas)=>{
    
    const seletor=somenteCompletas ? ".app__section-task-list-item-complete":".app__section-task-list-item"
    document.querySelectorAll(seletor).forEach(elemento =>{
        elemento.remove()
    })
    tarefas= tarefas.filter ? (tarefa => !tarefa.completa) : []
        atualizarTarefas()
}

btnRemoverConcluidas.onclick = ()=> removerTarefas(true)

btnRemoverTodas.onclick=()=> removerTarefas(false)