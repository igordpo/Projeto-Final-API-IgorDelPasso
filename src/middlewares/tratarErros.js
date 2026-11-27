function tratarErros(err, req, res, next) {
  console.log("ERRO:", err.code, err.message);

  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    res.status(400).json({ erro: "JSON invalido" });
    return;
  }

  res.status(500).json({ erro: "Erro interno no servidor" });
}

module.exports = tratarErros;
