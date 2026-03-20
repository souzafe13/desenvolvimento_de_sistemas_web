import * as service from '../services/filmeGeneroService.js';
import { Router } from "express";
const endpoints = Router();

endpoints.get('/filmeGenero', async (req, resp) => {
    try {
        let linhas = await service.listarFilmeGenero();
        resp.send(linhas);
    } catch (err) {
        resp.status(400).send({ erro: err.message });
    }
})

endpoints.post('/filmeGenero', async (req, resp) => {
    try {
        let relacao = req.body;
        let id = await service.adicionarFilmeGenero(relacao);
        
        resp.send({
            id: id
        })
    } catch (err) {
        resp.status(400).send({ erro: err.message });
    }
})

endpoints.delete('/filmeGenero/:id', async (req, resp) => {
    try {
        let id = Number(req.params.id);
        let linhasAfetadas = await service.deletarFilmeGenero(id);

        if (linhasAfetadas == 0) {
            resp.status(404).send({ erro: 'Associação não encontrada!' });
        } else {
            resp.send({
                linhasAfetadas: linhasAfetadas
            });
        }
    } catch (err) {
        resp.status(400).send({ erro: err.message });
    }
})

endpoints.get('/filmeGenero/filme/:id', async (req, resp) => {
    try {
        let idFilme = Number(req.params.id);
        let linha = await service.buscarFilmeGeneroPorId(idFilme);

        if (!linha) {
            resp.status(404).send({ erro: 'Nenhum gênero encontrado para este filme!' });
        } else {
            resp.send(linha);
        }
    } catch (err) {
        resp.status(400).send({ erro: err.message });
    }
})

export default endpoints;