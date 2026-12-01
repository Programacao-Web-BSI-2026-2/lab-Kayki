
const LIMITE = 100;
let itens = [];

const campoNome = document.querySelector("#nome");
const campoPreco = document.querySelector("#preco");
const campoQuantidade = document.querySelector("#quantidade");

const botaoAdicionar = document.querySelector("#btn-adicionar");
const botaoDesfazer = document.querySelector("#btn-desfazer");
const botaoLimpar = document.querySelector("#btn-limpar");

const mensagem = document.querySelector("#mensagem");
const lista = document.querySelector("#lista");
const quantidadeItens = document.querySelector("#qtd-itens");
const totalElemento = document.querySelector("#total");
const saldoElemento = document.querySelector("#saldo");
const descontoElemento = document.querySelector("#desconto");
const statusOrcamento = document.querySelector("#status-orcamento");

function atualizarTela() {
    lista.innerHTML = "";

    let total = 0;

    for (const item of itens) {
        const subtotal = item.preco * item.quantidade;
        total += subtotal;

        const elemento = document.createElement("li");

        elemento.textContent = `${item.nome} - ${item.quantidade} x R$ ${item.preco.toFixed(2)} = R$ ${subtotal.toFixed(2)}`;

        lista.appendChild(elemento);
    }

    quantidadeItens.textContent = itens.length;
    totalElemento.textContent = `R$ ${total.toFixed(2)}`;
    saldoElemento.textContent = `R$ ${(LIMITE - total).toFixed(2)}`;

    if (total > 150) {
        const totalComDesconto = total * 0.9;
        descontoElemento.textContent = `Total com 10% de desconto: R$ ${totalComDesconto.toFixed(2)}`;
    } else {
        descontoElemento.textContent = "";
    }

    if (total > LIMITE) {
        statusOrcamento.textContent = "Orçamento estourado!";
        statusOrcamento.classList.add("alerta");
    } else {
        statusOrcamento.textContent = "Dentro do orçamento";
        statusOrcamento.classList.remove("alerta");
    }
}

botaoAdicionar.addEventListener("click", () => {
    const nome = campoNome.value.trim();
    const preco = Number(campoPreco.value);
    const quantidade = Number(campoQuantidade.value);

    if (
        nome === "" ||
        campoPreco.value.trim() === "" ||
        Number.isNaN(preco) ||
        preco <= 0 ||
        campoQuantidade.value.trim() === "" ||
        Number.isNaN(quantidade) ||
        quantidade < 1 ||
        !Number.isInteger(quantidade)
    ) {
        mensagem.textContent = "Informe nome válido, preço e quantidade maiores que zero.";
        return;
    }

    mensagem.textContent = "";

    itens.push({
        nome: nome,
        preco: preco,
        quantidade: quantidade
    });

    campoNome.value = "";
    campoPreco.value = "";
    campoQuantidade.value = "1";

    campoNome.focus();

    atualizarTela();
});

botaoDesfazer.addEventListener("click", () => {
    itens.pop();
    atualizarTela();
});

botaoLimpar.addEventListener("click", () => {
    itens = [];
    mensagem.textContent = "";
    atualizarTela();
});
