function formatUserResponse(user) {
  return {
    mensagem: "Usuário cadastrado com sucesso!",
    dados: {
      nome: user.nome,
      email: user.email
    }
  };
}

module.exports = { formatUserResponse };
