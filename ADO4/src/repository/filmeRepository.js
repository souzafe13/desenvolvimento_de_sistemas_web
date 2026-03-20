import connection from "./connection.js";

export async function salvarFilme(filme) {
  const comando = `
    INSERT INTO filme (titulo, anoLancamento, duracao, sinopse, classificacao, ativo, cadastro)
         VALUES (?, ?, ?, ?, ?, ?, NOW())
  `

  const [resposta] = await connection.query(comando, [
    filme.titulo,
    filme.anoLancamento,
    filme.duracao,
    filme.sinopse,
    filme.classificacao,
    filme.ativo
])

  return resposta.insertId;
}


export async function listarFilmes() {
  let comando = `
SELECT id,
           titulo,
           anoLancamento,
           duracao,
           sinopse,
           classificacao,
           ativo,
           cadastro
 FROM filme 
  `

  const [linhas] = await connection.query(comando);
  return linhas;
}

export async function alterarFilme(id, filme) {
  let comando = `
    update filme
    SET    titulo = ?,
           anoLancamento = ?,
           duracao = ?,
           sinopse = ?,
           classificacao = ?,
           ativo = ?
    WHERE id = ?
  `

  const [resposta] = await connection.query(comando, [
    filme.titulo,
    filme.anoLancamento,
    filme.duracao,
    filme.sinopse,
    filme.classificacao,
    filme.ativo,
    id
  ]);
  return resposta.affectedRows;
}


export async function deletarFilme(id) {
  let comando = `
    delete 
       from filme
    where id = ?
  `

  const [resposta] = await connection.query(comando, [id]);
  return resposta.affectedRows;
}


export async function buscarFilmePorId(id) {
  let comando = `
    SELECT id,
           titulo,
           anoLancamento,
           duracao,
           sinopse,
           classificacao,
           ativo,
           cadastro
      FROM filme
     WHERE id = ?
  `;

  const [linhas] = await connection.query(comando, [id]);
  return linhas[0];
}