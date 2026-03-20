import * as service from '../services/filmeAtorService.js';
import { Router } from "express";
const endpoints = Router();

endpoints.get('/filmeAtor', async (req, resp) => {
    let linhas = await service.listarFilmeAtores();
    resp.send(linhas);
})

endpoints.post('/filmeAtor', async (req, resp) => {
    let relacao = req.body;
    let id = await service.salvarFilmeAtor(relacao);
    
    resp.send({
        id: id
    })
})

endpoints.delete('/filmeAtor/:id', async (req, resp) => {
    let id = Number(req.params.id);

    let linhasAfetadas = await service.deletarFilmeAtor(id);

    if (linhasAfetadas == 0) {
        resp.status(404).send({
            erro: 'Associação não encontrada!'
        })
    }
    else {
        resp.send({
            linhasAfetadas
        });
    }
})


endpoints.get('/filmeAtor/filme/:id', async (req, resp) => {
    let idFilme = Number(req.params.id);
    let linhas = await service.buscarAtoresPorFilme(idFilme);

    if (linhas.length == 0) {
        resp.status(404).send({
            erro: 'Nenhum ator encontrado para este filme!'
        })
    }
    else {
        resp.send(linhas);
    }
})

export default endpoints;