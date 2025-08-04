const { cadastrarUsuario } = require('./controllers/userController');

const requisicaoSimulada = {
  nome: 'Millena',
  email: 'millena@email.com',
  senha: '123456'
};

const resposta = cadastrarUsuario(requisicaoSimulada);

console.log(resposta);
