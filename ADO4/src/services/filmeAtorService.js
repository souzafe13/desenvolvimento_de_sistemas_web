import * as repo from '../repository/filmeAtorRepository.js';

export async function salvarFilmeAtor(relacao) {
    let id = await repo.salvarFilmeAtor(relacao);
    return id;
}

export async function listarFilmeAtores() {
    let linhas = await repo.listarFilmeAtores();
    return linhas;
}

export async function deletarFilmeAtor(id) {
    let linhasAfetadas = await repo.deletarFilmeAtor(id);
    return linhasAfetadas;
}

export async function buscarAtoresPorFilme(idFilme) {
    let linhas = await repo.buscarAtoresPorFilme(idFilme);
    return linhas;
}

