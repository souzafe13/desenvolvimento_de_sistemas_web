import connection from "./connection.js";

export async function salvarFilmeGenero(relacao) {
  const comando = `
    INSERT INTO filmegenero (filme, genero) 
         VALUES (?, ?)
  `;

  const [resposta] = await connection.query(comando, [
    relacao.idFilme, 
    relacao.idGenero
  ]);

  return resposta.insertId;
}
export async function listarFilmeGenero() {
  const comando = `
    SELECT fg.id     as id,
           f.titulo  as filme,
           g.nome    as genero
      FROM filmegenero fg
      JOIN filme       f ON fg.filme  = f.id
      JOIN genero      g ON fg.genero = g.id
  `;

  const [linhas] = await connection.query(comando);
  return linhas;
}

export async function deletarFilmeGenero(id) {
  const comando = `
    DELETE 
      FROM filmegenero
     WHERE id = ? 
  `;

  const [resposta] = await connection.query(comando, [id]);
  return resposta.affectedRows;
}

export async function buscarGenerosPorFilme(idFilme) {
  const comando = `
    SELECT g.nome as genero
      FROM filmegenero fg
      JOIN genero g ON fg.genero = g.id  
     WHERE fg.filme = ?                  
  `;

  const [linhas] = await connection.query(comando, [idFilme]);
  return linhas;
}