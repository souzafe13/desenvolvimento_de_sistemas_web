import * as repo from '../repository/obraRepository.js'

export async function cadastrarObra(obra) {
  let id = await repo.salvarObra(obra);
  return id;
}

export async function listarObras() {
    let linhas = await repo.listarObras();
    return linhas;
  }
  
export async function buscarObraPorId(id) {
    let linha = await repo.buscarObrarPorId(id);
    return linha;
  }

export async function alterarObra(id, nome) {
  let linhasAfetadas = await repo.alterarObra(id, nome);
  return linhasAfetadas;
}

export async function deletarObra(id) {
  let linhasAfetadas = await repo.deletarObra(id);
  return linhasAfetadas;
}


