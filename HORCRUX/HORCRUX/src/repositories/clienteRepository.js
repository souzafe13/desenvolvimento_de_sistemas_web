import connection from "./connection.js";

export async function salvarCliente(cliente) {
  const comando = `
    INSERT INTO cliente (nome, cpf, email, telefone, bloqueadoAte, NOW ())
         VALUES (?, ?, ?, ?, ?, ?)
  `;

  const [resposta] = await connection.query(comando, [
        cliente.nome,
        cliente.cpf,
        cliente.email,
        cliente.telefone,
        cliente.bloqueadoAte
  ]);

  return resposta.insertId;
}

export async function listarClientes() {
  const comando = `
    SELECT id,
           nome,
           cpf,
           email,
           telefone,
           bloqueadoAte
      FROM cliente
  `;

  const [linhas] = await connection.query(comando);
  return linhas;
}

export async function buscarClientePorId(id) {
    const comando = `
      SELECT id,
           nome,
           cpf,
           email,
           telefone,
           bloqueadoAte
        FROM cliente
       WHERE id = ?
    `;
  
    const [linhas] = await connection.query(comando, [id]);
    return linhas[0];
  }

export async function alterarCliente(id, cliente) {
  const comando = `
    UPDATE cliente
       SET nome = ?,
           cpf = ?,
           email = ?,
           telefone = ?,
           bloqueadoAte = ?
     WHERE id = ?
  `;

  const [resposta] = await connection.query(comando, [
    cliente.nome,
    cliente.cpf,
    cliente.email,
    cliente.telefone,
    cliente.bloqueadoAte,
    id
  ]);

  return resposta.affectedRows;
}

export async function deletarCliente(id) {
  const comando = `
    DELETE 
      FROM cliente
     WHERE id = ?
  `;

  const [resposta] = await connection.query(comando, [id]);
  return resposta.affectedRows;
}


