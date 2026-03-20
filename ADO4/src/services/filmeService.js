import * as repo from '../repository/filmeRepository.js'

export async function adicionarFilme(filme) {
  let id = await repo.salvarFilme(filme);
  return id;
}

export async function listarFilmes() {
  let linhas = await repo.listarFilmes();
  return linhas;
}

export async function alterarFilme(id, filme) {
  let linhasAfetadas = await repo.alterarFilme(id, filme);
  return linhasAfetadas;
}

export async function deletarFilme(id) {
  let linhasAfetadas = await repo.deletarFilme(id);
  return linhasAfetadas;
}

export async function buscarFilmePorId(id) {
  let linha = await repo.buscarFilmePorId(id);
  return linha;
}