import connection from "./connection.js";

export async function salvarVenda(venda) {
  const comando = `
    INSERT INTO venda (cliente_id, status, tipoPagamento, parcelas, desconto, frete, total, observacao)
      VALUES (?, ?, ?, ?, ? , ?, ?, ?, NOW());
  `

  const [resposta] = await connection.query(comando, [
    venda.cliente_id,
    venda.status,
    venda.tipoPagamento,
    venda.parcelas,
    venda.desconto,
    venda.frete,
    venda.total,
    venda.observacao,
])

  return resposta.insertId;
}


export async function listarVendas() {
  let comando = `
    select id,
    cliente_id,
    status,
    tipoPagamento,
    parcelas,
    desconto,
    frete,
    total,
    observacao,
    cadastro
  from venda; 
  `

  const [linhas] = await connection.query(comando);
  return linhas;
}

export async function alterarVenda(id, cliente_id) {
  let comando = `
    update venda
       set cliente_id = ?,
        status = ?,
        tipoPagamento = ?,
        parcelas= ?,
        desconto = ?,
        frete = ?,
        total = ?,
        observacao = ?,
     where id = ?
  `

  const [resposta] = await connection.query(comando, [
    venda.cliente_id,
    venda.status,
    venda.tipoPagamento,
    venda.parcelas,
    venda.desconto,
    venda.frete,
    venda.total,
    venda.observacao,
    id
  ]);
  return resposta.affectedRows;
}


export async function deletarVenda(id) {
  let comando = `
     delete 
       from venda
      where id = ?
  `

  const [resposta] = await connection.query(comando, [id]);
  return resposta.affectedRows;
}


export async function buscarVendaPorId(id) {
  let comando = `
    select id,
        cliente_id = ?,
        status = ?,
        tipoPagamento = ?,
        parcelas= ?,
        desconto = ?,
        frete = ?,
        total = ?,
        observacao = ?,
  from venda
  where id = ?;
  `

  const [linhas] = await connection.query(comando, [id]);
  return linhas[0];
}