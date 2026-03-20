import connection from "./connection.js";

export async function salvarObra(obra) {
  const comando = `
    INSERT INTO obra (titulo, autor, editora, isbn, anoPublicacao, estoque, ativo)
         VALUES (?, ?, ?, ?, ?, ?, ?)
  `;

  const [resposta] = await connection.query(comando, [
    obra.titulo,
    obra.autor,
    obra.editora,
    obra.isbn,
    obra.anoPublicacao,
    obra.estoque,
    obra.ativo
  ]);

  return resposta.insertId;
}

export async function listarObras() {
  const comando = `
    SELECT id,
           titulo,
           autor,
           editora,
           isbn,
           anoPublicacao,
           estoque,
           ativo
      FROM obra
  `;

  const [linhas] = await connection.query(comando);
  return linhas;
}

export async function buscarObraPorId(id) {
    const comando = `
      SELECT id,
             titulo,
             autor,
             editora,
             isbn,
             anoPublicacao,
             estoque,
             ativo
        FROM obra
       WHERE id = ?
    `;
  
    const [linhas] = await connection.query(comando, [id]);
    return linhas[0];
  }

export async function alterarObra(id, ator) {
  const comando = `
    UPDATE obra
       SET titulo = ?,
           autor = ?,
           editora = ?,
           isbn = ?,
           anoPublicacao = ?,
           aestoque = ?,
           ativo = ?
     WHERE id = ?
  `;

  const [resposta] = await connection.query(comando, [
    obra.titulo,
    obra.autor,
    obra.editora,
    obra.isbn,
    obra.anoPublicacao,
    obra.estoque,
    obra.ativo,
    id
  ]);

  return resposta.affectedRows;
}

export async function deletarObra(id) {
  const comando = `
    DELETE 
      FROM obra
     WHERE id = ?
  `;

  const [resposta] = await connection.query(comando, [id]);
  return resposta.affectedRows;
}


