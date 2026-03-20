import * as repo from '../repository/generoRepository.js';

export async function salvarGenero(genero) {
    return await repo.salvarGenero(genero);
}

export async function listarGeneros() {
    return await repo.listarGeneros();
}

export async function alterarGenero(id, genero) {
    return await repo.alterarGenero(id, genero);
}

export async function deletarGenero(id) {
    return await repo.deletarGenero(id);
}

export async function buscarGeneroPorId(id) {
    return await repo.buscarGeneroPorId(id);
}