import connection from "./connection.js";

export async function salvarGenero(genero) {
  const comando = `
    INSERT INTO genero (nome, ativo)
         VALUES (?, ?)
  `;

  const [resposta] = await connection.query(comando, [
    genero.nome,
    genero.ativo 
  ]);

  return resposta.insertId;
}

export async function listarGeneros() {
  const comando = `
    SELECT id,
           nome,
           ativo
      FROM genero
  `;

  const [linhas] = await connection.query(comando);
  return linhas;
}

export async function alterarGenero(id, genero) {
  const comando = `
    UPDATE genero
       SET nome = ?,
           ativo = ?
     WHERE id = ?
  `;

  const [resposta] = await connection.query(comando, [
    genero.nome,
    genero.ativo,
    id
  ]);

  return resposta.affectedRows;
}

export async function deletarGenero(id) {
  const comando = `
    DELETE 
      FROM genero
     WHERE id = ?
  `;

  const [resposta] = await connection.query(comando, [id]);
  return resposta.affectedRows;
}

export async function buscarGeneroPorId(id) {
  const comando = `
    SELECT id,
           nome,
           ativo
      FROM genero
     WHERE id = ?
  `;

  const [linhas] = await connection.query(comando, [id]);
  return linhas[0];
}