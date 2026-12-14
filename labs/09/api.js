export class ComprasApi {
  constructor(url = "https://jsonplaceholder.typicode.com/posts") {
    this.url = url;
  }

  async listar() {
    const response = await fetch(this.url, {
      method: "GET"
    });

    if (!response.ok) {
      throw new Error(`Erro ao carregar itens (HTTP ${response.status})`);
    }

    const dados = await response.json();
    return dados.slice(0, 5);
  }

  async criar(novoItem) {
    const response = await fetch(this.url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(novoItem)
    });

    if (!response.ok) {
      throw new Error(`Erro ao criar item (HTTP ${response.status})`);
    }

    return await response.json();
  }
}
