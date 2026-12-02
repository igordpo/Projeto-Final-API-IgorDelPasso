const { db } = require("../config/db");

const PRIORIDADES = ["baixa", "media", "alta"];
const STATUS = ["a_fazer", "fazendo", "feita"];

function validarTarefa(dados, completo) {
  if (!dados) return "Envie os dados da tarefa em JSON";

  if (completo && !dados.titulo) return "O titulo e obrigatorio";
  if (completo && !dados.prioridade) return "A prioridade e obrigatoria";
  if (completo && !dados.status) return "O status e obrigatorio";

  if (
    dados.prioridade !== undefined &&
    !PRIORIDADES.includes(dados.prioridade)
  ) {
    return "A prioridade deve ser baixa, media ou alta";
  }

  if (dados.status !== undefined && !STATUS.includes(dados.status)) {
    return "O status deve ser a_fazer, fazendo ou feita";
  }

  return null;
}

async function listarTarefas(filtros = {}) {
  let consulta =
    "SELECT tarefas.*, categorias.nome AS categoria FROM tarefas LEFT JOIN categorias ON tarefas.categoria_id = categorias.id";
  const condicoes = [];
  const parametros = [];

  if (filtros.status) {
    condicoes.push("tarefas.status = ?");
    parametros.push(filtros.status);
  }
  if (filtros.prioridade) {
    condicoes.push("tarefas.prioridade = ?");
    parametros.push(filtros.prioridade);
  }
  if (condicoes.length > 0) {
    consulta += " WHERE " + condicoes.join(" AND ");
  }

  const [linhas] = await db.query(consulta, parametros);
  return linhas;
}

async function buscarTarefaPorId(id) {
  const [linhas] = await db.query(
    "SELECT tarefas.*, categorias.nome AS categoria FROM tarefas LEFT JOIN categorias ON tarefas.categoria_id = categorias.id WHERE tarefas.id = ?",
    [id]
  );
  return linhas[0] || null;
}

async function criarTarefa(dados) {
  const [resultado] = await db.query(
    "INSERT INTO tarefas (titulo, prioridade, status, categoria_id) VALUES (?, ?, ?, ?)",
    [
      dados.titulo,
      dados.prioridade,
      dados.status,
      dados.categoria_id ?? null,
    ]
  );
  return await buscarTarefaPorId(resultado.insertId);
}

async function atualizarTarefa(id, dados) {
  const [resultado] = await db.query(
    "UPDATE tarefas SET titulo = ?, prioridade = ?, status = ?, categoria_id = ? WHERE id = ?",
    [
      dados.titulo,
      dados.prioridade,
      dados.status,
      dados.categoria_id ?? null,
      id,
    ]
  );
  if (resultado.affectedRows === 0) return null;
  return await buscarTarefaPorId(id);
}

async function atualizarParcialTarefa(id, dados) {
  const tarefa = await buscarTarefaPorId(id);
  if (!tarefa) return null;

  if (dados.titulo !== undefined) tarefa.titulo = dados.titulo;
  if (dados.prioridade !== undefined) tarefa.prioridade = dados.prioridade;
  if (dados.status !== undefined) tarefa.status = dados.status;
  if (dados.categoria_id !== undefined) tarefa.categoria_id = dados.categoria_id;

  return await atualizarTarefa(id, tarefa);
}

async function deletarTarefa(id) {
  const [resultado] = await db.query("DELETE FROM tarefas WHERE id = ?", [id]);
  return resultado.affectedRows > 0;
}

module.exports = {
  validarTarefa,
  listarTarefas,
  buscarTarefaPorId,
  criarTarefa,
  atualizarTarefa,
  atualizarParcialTarefa,
  deletarTarefa,
};
