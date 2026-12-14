export class ItemCompra {
  constructor({ id, nome, title, preco, quantidade, detalhes } = {}) {
    this.id = id ?? Date.now();
    this.nome = nome ?? title ?? "Item sem nome";
    this.preco = Number(preco ?? 10);
    this.quantidade = Number(quantidade ?? 1);
    this.categoria = detalhes?.categoria ?? "Geral";
  }

  calcularSubtotal() {
    return this.preco * this.quantidade;
  }

  formatarTexto() {
    return `${this.nome} [${this.categoria}] — ${this.quantidade}x R$ ${this.preco.toFixed(2)} = R$ ${this.calcularSubtotal().toFixed(2)}`;
  }
}

export class ControleOrcamento {
  constructor(limite = 100) {
    this.limite = limite;
  }

  calcularResumo(itens) {
    const quantidadeItens = itens.length;
    const total = itens.reduce((soma, item) => soma + item.calcularSubtotal(), 0);
    const saldo = this.limite - total;
    const estourado = total > this.limite;
    const valorComDesconto = total > 150 ? total * 0.9 : null;

    return {
      quantidadeItens,
      total,
      saldo,
      estourado,
      valorComDesconto
    };
  }
}
