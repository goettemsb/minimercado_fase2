// Mensagem de boas-vindas ao carregar a página
document.addEventListener("DOMContentLoaded", () => {
  alert("Bem-vindo ao MiniMercado Bom Preço!");
});

// Validação simples do formulário de cadastro
document.getElementById("formCadastro").addEventListener("submit", function(event){
  event.preventDefault(); // cancela envio automático
  alert("Cadastro realizado com sucesso! Obrigado por escolher nosso minimercado.");
  this.reset(); // limpa os campos após cadastro
});