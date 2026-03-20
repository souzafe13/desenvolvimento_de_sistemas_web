import * as repo from '../repository/filmeGeneroRepository.js'

export async function adicionarFilmeGenero(filmeGenero) {
  let id = await repo.salvarFilmeGenero(filmeGenero);
  return id;
}

export async function listarFilmeGenero() {
  let linhas = await repo.listarFilmeGenero();
  return linhas;
}

export async function deletarFilmeGenero(id) {
  let linhasAfetadas = await repo.deletarFilmeGenero(id);
  return linhasAfetadas;
}

export async function buscarFilmeGeneroPorId(id) {
  let linha = await repo.buscarFilmeGeneroPorId(id);
  return linha;
}