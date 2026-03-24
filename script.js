const form = document.getElementById("chamadoForm");
const listaChamados = document.getElementById("listaChamados");

let chamados = [];

function gerarClassePrioridade(prioridade) {
  if (prioridade === "Baixa") return "prioridade-baixa";
  if (prioridade === "Média") return "prioridade-media";
  return "prioridade-alta";
}

function renderizarChamados() {
  if (chamados.length === 0) {
    listaChamados.innerHTML = '<p class="vazio">Nenhum chamado cadastrado ainda.</p>';
    return;
  }

  listaChamados.innerHTML = "";

  chamados.forEach((chamado) => {
    const div = document.createElement("div");
    div.className = "chamado";

    div.innerHTML = `
      <h3>${chamado.titulo}</h3>
      <p class="info"><strong>Cliente:</strong> ${chamado.cliente}</p>
      <p class="info"><strong>Descrição:</strong> ${chamado.descricao}</p>
      <div class="badges">
        <span class="badge ${gerarClassePrioridade(chamado.prioridade)}">${chamado.prioridade}</span>
        <span class="badge status">${chamado.status}</span>
      </div>
      <div class="acoes">
        <button onclick="fecharChamado(${chamado.id})" class="btn-secundario">Fechar chamado</button>
        <button onclick="removerChamado(${chamado.id})">Remover</button>
      </div>
    `;

    listaChamados.appendChild(div);
  });
}

function fecharChamado(id) {
  chamados = chamados.map((chamado) => {
    if (chamado.id === id) {
      return { ...chamado, status: "Fechado" };
    }
    return chamado;
  });

  renderizarChamados();
}

function removerChamado(id) {
  chamados = chamados.filter((chamado) => chamado.id !== id);
  renderizarChamados();
}

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const cliente = document.getElementById("cliente").value.trim();
  const titulo = document.getElementById("titulo").value.trim();
  const descricao = document.getElementById("descricao").value.trim();
  const prioridade = document.getElementById("prioridade").value;

  const novoChamado = {
    id: Date.now(),
    cliente,
    titulo,
    descricao,
    prioridade,
    status: "Aberto"
  };

  chamados.push(novoChamado);
  renderizarChamados();
  form.reset();
});