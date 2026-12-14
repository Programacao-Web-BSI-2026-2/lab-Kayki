import { ItemCompra, ControleOrcamento } from "./models.js";
import { ComprasApi } from "./api.js";

const api = new ComprasApi();
const orcamento = new ControleOrcamento();
let itens = [];

const formulario = document.querySelector("#formulario");
const inputNome = document.querySelector("#nome");
const inputPreco = document.querySelector("#preco");
const inputQuantidade = document.querySelector("#quantidade");
const inputCategoria = document.querySelector("#categoria");

const botaoAdicionar = document.querySelector("#btn-adicionar");
const botaoDesfazer = document.querySelector("#btn-desfazer");
const botaoLimpar = document.querySelector("#btn-limpar");

const mensagem = document.querySelector("#mensagem");
const listaEl = document.querySelector("#lista");
const qtdItensEl = document.querySelector("#qtd-itens");
const totalEl = document.querySelector("#total");
const saldoEl = document.querySelector("#saldo");
const descontoEl = document.querySelector("#desconto");
const statusOrcamentoEl = document.querySelector("#status-orcamento");

const formatarMoeda = (valor) =>
  new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL"
  }).format(valor);

function exibirMensagem(texto, estado = "") {
  mensagem.textContent = texto;
  mensagem.className = `mensagem ${estado}`;
}

function atualizarTela() {
  listaEl.textContent = "";

  for (const item of itens) {
    const li = document.createElement("li");
    li.textContent = item.formatarTexto();
    listaEl.appendChild(li);
  }

  const resumo = orcamento.calcularResumo(itens);

  qtdItensEl.textContent = String(resumo.quantidadeItens);
  totalEl.textContent = formatarMoeda(resumo.total);
  saldoEl.textContent = formatarMoeda(resumo.saldo);
  descontoEl.textContent = resumo.valorComDesconto === null
    ? ""
    : `Total com 10% de desconto: ${formatarMoeda(resumo.valorComDesconto)}`;

  if (resumo.estourado) {
    statusOrcamentoEl.textContent = "Orçamento estourado!";
    statusOrcamentoEl.classList.add("alerta");
  } else {
    statusOrcamentoEl.textContent = "Dentro do orçamento";
    statusOrcamentoEl.classList.remove("alerta");
  }

  botaoDesfazer.disabled = itens.length === 0;
  botaoLimpar.disabled = itens.length === 0;
}

async function carregarLista() {
  exibirMensagem("Carregando lista...", "carregando");
  botaoAdicionar.disabled = true;

  try {
    const dados = await api.listar();
    itens = dados.map((dado) => new ItemCompra(dado));
    atualizarTela();

    if (itens.length === 0) {
      exibirMensagem("Nenhum item na lista.", "vazio");
    } else {
      exibirMensagem("Lista carregada com sucesso.", "sucesso");
    }
  } catch (erro) {
    exibirMensagem(erro.message, "erro");
  } finally {
    botaoAdicionar.disabled = false;
  }
}

formulario.addEventListener("submit", async (evento) => {
  evento.preventDefault();

  const nome = inputNome.value.trim();
  const preco = Number(inputPreco.value);
  const quantidade = Number(inputQuantidade.value);
  const categoriaValor = inputCategoria.value.trim();

  if (nome === "") {
    exibirMensagem("Informe o nome do item.", "erro");
    return;
  }

  if (inputPreco.value.trim() === "" || Number.isNaN(preco) || preco <= 0) {
    exibirMensagem("Informe um preço válido maior que zero.", "erro");
    return;
  }

  if (
    inputQuantidade.value.trim() === "" ||
    Number.isNaN(quantidade) ||
    quantidade < 1 ||
    !Number.isInteger(quantidade)
  ) {
    exibirMensagem("Informe uma quantidade válida (número inteiro maior que zero).", "erro");
    return;
  }

  const payload = {
    nome,
    preco,
    quantidade,
    detalhes: categoriaValor ? { categoria: categoriaValor } : null
  };

  botaoAdicionar.disabled = true;
  exibirMensagem("Salvando item...", "carregando");

  try {
    const itemCriado = await api.criar(payload);
    itens = [...itens, new ItemCompra(itemCriado)];
    atualizarTela();
    formulario.reset();
    inputQuantidade.value = "1";
    exibirMensagem("Item adicionado com sucesso.", "sucesso");
    inputNome.focus();
  } catch (erro) {
    exibirMensagem(erro.message, "erro");
  } finally {
    botaoAdicionar.disabled = false;
  }
});

botaoDesfazer.addEventListener("click", () => {
  if (itens.length === 0) return;

  itens = itens.slice(0, -1);
  atualizarTela();
  exibirMensagem("Último item removido da lista.", "sucesso");
});

botaoLimpar.addEventListener("click", () => {
  itens = [];
  atualizarTela();
  exibirMensagem("Lista limpa.", "sucesso");
});

atualizarTela();
carregarLista();
