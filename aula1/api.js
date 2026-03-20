/*Abrir pasta DSW>aula_01, abrir cmd/terminal command prompt e digitar os seguintes comandos:
npm init -y 
npm i express 
node api.js 
No pakcage json, trocar o type para modulo = "type": "module"
http://localhost:5010/ */


import express from 'express';

const api = express();

api.get('/hello', (req, resp) => {
    resp.send('hello, world!');
})

api.get('/suave/:nome' , (req,resp) => {
    let nome = req.params.nome;
    resp.send('suave ' + nome + '?');
})

api.get('/tranquilo', (req, resp) => {
    let nome = req.query.nome;
    resp.send('Tranquilo, ' + nome + '?');
})

api.get('/dobro', (req, resp) => {
    let numero = Number (req.query.numero);
    let dobro = numero * 2;
    resp.send('O dobro é:  ' + dobro);
})

api.get('/somar', (req, resp) => {
    let numero = Number (req.query.numero);
    let numero2 = Number (req.query.numero2);
    let somar = numero + numero2;
    resp.send('O resultado é:  ' + somar);
})

api.get('/media', (req, resp) => {
    let numero = Number (req.query.numero);
    let numero2 = Number (req.query.numero2);
    let numero3 = Number (req.query.numero3);
    let media = (numero + numero2 + numero3) / 3;
    resp.send('A média calculada é:  ' + media);
})

api.get('/media;numero/:numero2/:numero3', (req, resp) => {
    let n1 = Number (req.query.numero);
    let n2 = Number (req.query.numero2);
    let n3 = Number (req.query.numero3);

   let media =  (n1 + n2 + n3) / 3;
   let situacao = media >=6 ? 'Aprovado' : 'Reprovado';

   resp.send('Média : ' + media + '. Situação: ' + situacao);
})

api.listen(5010, () => console.log('API subiu!'));