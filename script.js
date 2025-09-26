document.addEventListener('DOMContentLoaded', function(){
    const botaoDeAcessibilidade = document.getElementById('botao-acessibilidade')
    const opcoesDeAcessibilidade = document.getElementById('opcoes-acessibilidade')
 
    botaoDeAcessibilidade.addEventListener('click', function (){
     botaoDeAcessibilidade.classList.toggle('rotacao-botao');
     opcoesDeAcessibilidade.classList.toggle('apresenta-lista')
 
     const botaoSelecionado = botaoDeAcessibilidade.getAttribute('aria-expanded') === 'true';
     botaoDeAcessibilidade.setAttribute('aria-expanded', !botaoSelecionado)
   
    })
 
     const aumentaFonteBotao = document.getElementById('aumentar-fonte');
     const diminuiFonteBotao = document.getElementById('diminuir-fonte');
     
     const alternaContraste = document.getElementById('alterna-contraste')
 
     let tamanhoAtualFonte = 1;
 
     aumentaFonteBotao.addEventListener('click', function(){
         tamanhoAtualFonte += 0.1;
         document.body.style.fontSize = `${tamanhoAtualFonte}rem`
 
     })
 
     diminuiFonteBotao.addEventListener('click', function(){
         tamanhoAtualFonte -= 0.1;
         document.body.style.fontSize = `${tamanhoAtualFonte}rem`
 
     })
 
     alternaContraste.addEventListener('click', function(){
         document.body.classList.toggle('alto-contraste')
     })
 
 
 })
 
 ScrollReveal().reveal('#inicio', { delay: 500 });
 ScrollReveal().reveal('#tropicalia', { delay: 500 });
 ScrollReveal().reveal('#galeria', { delay: 500 });
 ScrollReveal().reveal('#contato', { delay: 500 });

 // Obtém o modal e o botão de fechar
const modal = document.getElementById("modal-personagem");
const closeBtn = document.querySelector(".close-btn");

// Obtém a área de descrição dentro do modal
const modalDescricao = document.getElementById("modal-descricao");

// Obtém todas as imagens clicáveis
const imagensPersonagem = document.querySelectorAll("[data-personagem]");

// Função para abrir o modal
function abrirModal(descricao) {
    modalDescricao.innerHTML = descricao;
    modal.style.display = "block";
}

// Adiciona o evento de clique a cada imagem
imagensPersonagem.forEach(img => {
    img.addEventListener("click", () => {
        const descricao = img.getAttribute("data-descricao");
        abrirModal(descricao);
    });
});

// Adiciona o evento de clique ao botão de fechar
closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
});

// Fecha o modal se o usuário clicar fora da caixa do modal
window.addEventListener("click", (event) => {
    if (event.target === modal) {
        modal.style.display = "none";
    }
});
