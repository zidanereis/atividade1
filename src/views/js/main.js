// main.js

// Função executada quando o usuário realiza a ação principal
function acaoPrincipal() {
    alert("Ação realizada com sucesso!")

    // Mudança visual para feedback de UX
    document.body.style.backgroundColor = "#e6ffe6"
}

// Detecta clique no botão principal
document.addEventListener("DOMContentLoaded", function () {

    const botaoPrincipal = document.getElementById("botaoPrincipal")

    if (botaoPrincipal) {
        botaoPrincipal.addEventListener("click", acaoPrincipal)
    }

})