let botaoSom = document.querySelector(".botao-som")
let video = document.querySelector("video")
let botao = document.querySelector(".link-info")
let modal = document.querySelector(".modal")
let mutar = document.querySelector(".desligar-som")

botaoSom.addEventListener("click", ligaSom)
mutar.addEventListener("click", dsom)

function ligaSom(){
    video.muted = false
}

function dsom(){
    video.muted = true
}

botao.addEventListener("click", mostrarModal)
modal.addEventListener("click", esconderModal)

function mostrarModal(){
    modal.style.display = "block"
}

function esconderModal(){
    modal.style.display = "none"
}