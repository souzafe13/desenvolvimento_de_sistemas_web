/*Abrir pasta DSW>aula_01, abrir cmd/terminal command prompt e digitar os seguintes comandos:
npm init -y 
npm i express 
node api.js 
No pakcage json, trocar o type para modulo = "type": "module"
http://localhost:5010/ */

import express from "express";
const api = express();
api.use(express.json()); // esse aqui é necessário para ler o req.body

// postman caminho: http://localhost:5010/ping

api.get("/ping", (req, resp) => {
  resp.send("pong!");
});

//  || parâmetro de rota: ||

// postman caminho da rota: http://localhost:5010/calculadora/somar/10/5

api.get("/calculadora/somar/:num1/:num2", (req, resp) => {
  let n1 = Number(req.params.num1);
  let n2 = Number(req.params.num2);
  let s = n1 + n2;

  resp.send({
    soma: s,
  });
});

// || parâmetro de query: ||

// postman caminho da query:  http://localhost:5010/calculadora/subtrair?num1=10&num2=5

api.get("/calculadora/subtrair", (req, resp) => {
  let n1 = Number(req.query.num1);
  let n2 = Number(req.query.num2);
  let sub = n1 - n2;

  resp.send({
    subtracao: sub,
  });
});

// || parâmetro de corpo: ||

// *** não funciona com get *** tem que usar o post e alterar funções no postman
// colocar "raw" e em text, colocar "JSON"
 
//api.post('/calculadora/multiplicar', (req, resp) =>{
/* //opção 1
    let dados = req.body;
    let mult - dados.n1 * dados.n2;

    // opção 2
    let n1 = req.body.n1;
    let n2 = req.body.n2;
    let mult = n1 * n2;

    // opção 3
    /*let { n1, n2} = req.body;
    let mult = n1 * n2;

    resp.send({
    multiplicacao: m,
    })
    */

// Exercicio 1 rota
// postman: http://localhost:3000/media1/8/7/9

api.get("/media1/:nota1/:nota2/:nota3", (req, resp) => {
  let n1 = Number(req.params.nota1);
  let n2 = Number(req.params.nota2);
  let n3 = Number(req.params.nota3);
  let media1 = (n1 + n2 + n3) / 3;

  resp.send({
    media: media1,
    situacao: media1 >= 6 ? "Aprovado" : "Reprovado"
  });
});

// Exercicio 2 query
// postman: http://localhost:3000/media2?n1=5&n2=6&n3=4
// não posso esquecer que no query eu uso ?, & e coloco chave=valor

api.get("/media2", (req, resp) => {
  let n1 = Number(req.query.nota1);
  let n2 = Number(req.query.nota2);
  let n3 = Number(req.query.nota3);
  let media2 = (n1 + n2 + n3) / 3;

  resp.send({
    media: media2,
    situacao: media2 >= 6 ? "Aprovado" : "Reprovado"
  });
});

// Exercicio 3 corpo
// postman: http://localhost:5010/media3
// não esquecer de mudar o body-> raw, text-> JSON e colar o texto

api.post("/media3", (req, resp) => {
  let { n1, n2, n3 } = req.body;
  let media = (Number(n1) + Number(n2) + Number(n3)) / 3;

  resp.send({
    media: media,
    situacao: media>= 6 ? "aprovado" : "Reprovado"
  });
});

// Exercício 4 Mix
// postman: http://localhost:5010/media4/7?n2=7 (na do professor, estava porta 3000)


api.post("/media4/:n1", (req, resp) => {
    let n1 = Number(req.params.n1); 
    let n2 = Number(req.query.n2); 
    let n3 = Number(req.body.n3); 

    let media = (n1 + n2 + n3) / 3;

    resp.send({
        media: media.toFixed(1),
        situacao: media >= 6 ? "Aprovado" : "Reprovado"
    });
});

// Exercício 5: Manipulação de Coleções (Super Média)
// postman: http://localhost:5010/media/super

api.post("/media/super", (req, resp) => {
        let alunos = req.body;     
        let resultados = alunos.map(aluno => {
        let n1 = aluno.notas.n1;
        let n2 = aluno.notas.n2;
        let n3 = aluno.notas.n3;
        
        let media = (n1 + n2 + n3) / 3;
        
        return {
            nome: aluno.nome,
            media: Number(media.toFixed(1)),
            situacao: media >= 6 ? "Aprovado" : "Reprovado"
        };
    });

    resp.send(resultados);
});

api.listen(5010, () => console.log("API subiu com o ping e pong!"));