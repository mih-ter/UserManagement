const User = require('../models/userModel');
const { formatUserResponse } = require('../views/userView');

function cadastrarUsuario(req) {
  const { nome, email, senha } = req;

  const novoUsuario = new User(nome, email, senha);

 return formatUserResponse(novoUsuario);
}

module.exports = { cadastrarUsuario };
