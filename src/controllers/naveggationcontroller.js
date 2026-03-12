 // NavigationController.js

/*
Este arquivo funciona como o "recepcionista" do sistema.

Ele recebe as ações do usuário e decide para qual tela o sistema deve ir.

Exemplo de lógica:

1. Se o usuário clicar em "Cadastrar":
   - O Controller valida os dados do formulário.
   - Se os dados estiverem corretos, o sistema redireciona para a tela de sucesso.

2. Se o usuário clicar em "Login":
   - O Controller verifica se o usuário existe.
   - Se estiver correto, redireciona para o painel principal.

3. Se houver erro nos dados:
   - O sistema mostra uma mensagem de erro ao usuário.
*/

function navegarPara(pagina) {
    console.log("Redirecionando para:", pagina)
    window.location.href = pagina
}