import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import adicionarRotas from './ROUTES.JS'

const api = express();
api.use(express.json());
api.use(cors());

adicionarRotas(api);

const porta = process.env.PORTA;
api.listen(porta, () => console.log(`<<< API da HORCRUX 2 subiu na porta ${porta}!>>>>`));
