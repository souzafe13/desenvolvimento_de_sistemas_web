import connection from "./connection.js";

export async function salvarAtor(ator) {
  const comando = `
    INSERT INTO ator (nome, nacionalidade, dataNascimento)
         VALUES (?, ?, ?)
  `;

  const [resposta] = await connection.query(comando, [
    ator.nome,
    ator.nacionalidade,
    ator.dataNascimento
  ]);

  return resposta.insertId;
}

export async function listarAtores() {
  const comando = `
    SELECT id,
           nome,
           nacionalidade,
           dataNascimento
      FROM ator
  `;

  const [linhas] = await connection.query(comando);
  return linhas;
}

export async function alterarAtor(id, ator) {
  const comando = `
    UPDATE ator
       SET nome = ?,
           nacionalidade = ?,
           dataNascimento = ?
     WHERE id = ?
  `;

  const [resposta] = await connection.query(comando, [
    ator.nome,
    ator.nacionalidade,
    ator.dataNascimento,
    id
  ]);

  return resposta.affectedRows;
}

export async function deletarAtor(id) {
  const comando = `
    DELETE 
      FROM ator
     WHERE id = ?
  `;

  const [resposta] = await connection.query(comando, [id]);
  return resposta.affectedRows;
}

export async function buscarAtorPorId(id) {
  const comando = `
    SELECT id,
           nome,
           nacionalidade,
           dataNascimento
      FROM ator
     WHERE id = ?
  `;

  const [linhas] = await connection.query(comando, [id]);
  return linhas[0];
}