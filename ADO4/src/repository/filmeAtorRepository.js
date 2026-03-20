import connection from "./connection.js";

export async function salvarFilmeAtor(relacao) {
  const comando = `
    INSERT INTO filmeator (filme, ator, personagem, protagonista)
         VALUES (?, ?, ?, ?)
  `;

  const [resposta] = await connection.query(comando, [
    relacao.idFilme,
    relacao.idAtor,
    relacao.personagem,
    relacao.protagonista 
  ]);

  return resposta.insertId;
}

export async function listarFilmeAtores() {
  const comando = `
    SELECT fa.id         as id,          
           f.titulo      as nomeFilme,
           a.nome        as nomeAtor,
           fa.personagem as personagem  
      FROM filmeator fa
      JOIN filme f ON fa.filme = f.id    
      JOIN ator  a ON fa.ator  = a.id     
  `;

  const [linhas] = await connection.query(comando);
  return linhas;
}

export async function deletarFilmeAtor(id) {
  const comando = `
    DELETE FROM filmeator WHERE id = ?   
  `;

  const [resposta] = await connection.query(comando, [id]);
  return resposta.affectedRows;
}