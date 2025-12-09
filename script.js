// classe Produto
class Produto {
  constructor(nome, preco, categoria, emEstoque) {
    this.nome = nome;
    this.preco = preco;
    this.categoria = categoria;
    this.emEstoque = emEstoque;
  }
}

// produtos  estáticos
const produtos = [
  new Produto("Ursinho de pelúcia", 300, "Brinquedos", true),
  new Produto("Máquina de lavar louça", 8000, "Eletrodomésticos", true),
  new Produto("Cama de casal", 1800, "Casa", false),
  new Produto("Macbook Pro", 9000, "Eletrônicos", true),
  new Produto("Vestido", 120, "Roupas", false)
];

const resultado = document.getElementById("resultado");

// mostrar lista de produtos
function mostrar(lista) {
  resultado.innerHTML = "";
  lista.forEach(p => {
    resultado.innerHTML += `
      <p>
        <strong>${p.nome}</strong> - R$ ${p.preco} - ${p.categoria} - 
        ${p.emEstoque ? "Em estoque" : "Sem estoque"}
      </p>
    `;
  });
}

// botões
document.getElementById("btnTodos").onclick = () => {
  mostrar(produtos);
};

document.getElementById("btnEstoque").onclick = () => {
  const filtrados = produtos.filter(p => p.emEstoque);
  mostrar(filtrados);
};

document.getElementById("btnTotal").onclick = () => {
  const total = produtos
    .filter(p => p.emEstoque)
    .reduce((soma, p) => soma + p.preco, 0);

  resultado.innerHTML = `<p><strong>Total em estoque: R$ ${total}</strong></p>`;
};
