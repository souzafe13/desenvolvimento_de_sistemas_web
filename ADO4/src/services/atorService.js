import * as repo from '../repository/atorRepository.js'

export async function adicionarAtor(Ator) {
  let id = await repo.salvarAtor(Ator);
  return id;
}

export async function listarAtores() {
  let linhas = await repo.listarAtores();
  return linhas;
}

export async function alterarAtor(id, nome) {
  let linhasAfetadas = await repo.alterarAtor(id, nome);
  return linhasAfetadas;
}

export async function deletarAtor(id) {
  let linhasAfetadas = await repo.deletarAtor(id);
  return linhasAfetadas;
}

export async function buscarAtorPorId(id) {
  let linha = await repo.buscarAtorPorId(id);
  return linha;
}