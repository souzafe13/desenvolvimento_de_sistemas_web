import {Router} from 'express';

const endpoints = Router();

endpoints.get('/nivel1/ping', (req, resp) =>{
    resp.send('pong nivel1');
})


// Exercicio 1
// Postman: http://localhost5010/nivel1/media/Fernanda/10/10/10

endpoints.get('/nivel1/media/:aluno/:n1/:n2/:n3', (req, resp) => {
    let aluno = String(req.params.nome);
    let n1 = Number(req.params.nota1);
    let n2 = Number(req.params.nota2);
    let n3 = Number(req.params.nota3);
    
    let m = (n1 + n2 + n3) / 3;{
      if(m >= 6){
      aluno + " - " + m + " - " + "Aprovado!"
    } else if (m <= 5) {
      aluno + " - " + m + " - " + "Reprovado!"
    } else if (m < 0) {
      "Nota inválida!"
    };
  }

    resp.send({
      resultado: m
    });
  });

    // Exercício 2
    // postman: http://localhost5010/nivel1/leituraLivro *** não esquecer que é um post

endpoints.post('/nivel1/leituraLivro', (req, resp) => {
      let livro = String.req.body; 
      let {paginas, tempoPorPágina} = req.body; 
      let tempoLeitura = ('Foram' + (Number(paginas) * Number(tempoPorPágina))/60 + 'horas para ler o livro: ' + livro); 
            
      resp.send({
        tempoLeitura
      })
    });
  
  export default endpoints;

  // não esquecer de usar o vetor *** 


