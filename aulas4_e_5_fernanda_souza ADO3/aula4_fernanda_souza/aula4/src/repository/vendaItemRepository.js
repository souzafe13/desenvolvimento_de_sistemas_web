import connection from "./connection.js";

export async function salvarVendaItem(vendaItem) {
  const comando = `
    INSERT INTO vendaItem (produto, venda, quantidade, preco)
      VALUES (?, ?, ?, ?);
  `

  const [resposta] = await connection.query(comando, [
    vendaItem.produto,
    vendaItem.venda,
    vendaItem.quantidade,
    vendaItem.preco,
])

  return resposta.insertId;
}


export async function listarVendasItens() {
  let comando = `
    select id,
        produto,
        venda, 
        quantidade,
        preco
  from vendaItem; 
  `

  const [linhas] = await connection.query(comando);
  return linhas;
}

export async function alterarVendaItem(id, produto) {
  let comando = `
    update vendaItem
       set produto = ?,
       venda = ?,
       quantidade = ?,
       preco = ?     
     where id = ?
  `

  const [resposta] = await connection.query(comando, [
    vendaItem.produto,
    vendaItem.venda,
    vendaItem.quantidade,
    vendaItem.preco,
    id
  ]);
  return resposta.affectedRows;
}


export async function deletarVendaItem(id) {
  let comando = `
     delete 
       from vendaItem
      where id = ?
  `

  const [resposta] = await connection.query(comando, [id]);
  return resposta.affectedRows;
}


export async function buscarVendaItemPorId(id) {
  let comando = `
    select id,
        produto,
        venda, 
        quantidade,
        preco
  from vendaItem
  where id = ?;
  `

  const [linhas] = await connection.query(comando, [id]);
  return linhas[0];
}