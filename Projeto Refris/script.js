let item = document.querySelectorAll('.item')
let passar = document.getElementById('passar')
let voltar = document.getElementById('voltar')

let contar = item.length
let ativo = 0

passar.onclick = () => {
    let sumirAtivo = document.querySelector('.ativo')
    sumirAtivo.classList.remove('ativo')

    ativo = ativo >= contar -1 ? 0 : ativo +1
    item[ativo].classList.add('ativo')
}

voltar.onclick = () => {
    let sumirAtivo = document.querySelector('.ativo')
    sumirAtivo.classList.remove('ativo')

    ativo = ativo <= 0 ? contar - 1 : ativo - 1
    item[ativo].classList.add('ativo')
}