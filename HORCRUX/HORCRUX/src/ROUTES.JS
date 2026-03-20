import { Router } from 'express';

import obraController from './controller/obraController.js';


export default function adicionarRotas(api) {
    api.use(obraController);

}


