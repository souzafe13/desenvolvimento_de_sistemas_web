import { Router } from 'express';
// Importação dos controllers
import atorController from './controller/atorController.js';
import filmeController from './controller/filmeController.js';
import generoController from './controller/generoController.js';
import filmeAtorController from './controller/filmeAtorController.js';
import filmeGeneroController from './controller/filmeGeneroController.js';

// Criamos uma função que recebe a instância do servidor (api)
export default function adicionarRotas(api) {
    api.use(atorController);
    api.use(filmeController);
    api.use(generoController);
    api.use(filmeAtorController);
    api.use(filmeGeneroController);
}

// no rota é só controller