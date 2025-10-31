const API_URL = "http://localhost:3000/produtos"; // Rota da API Express

// Função para listar todos os produtos (GET /)
async function listarProdutos() {
  try {
    const res = await fetch(API_URL);
    const produtos = await res.json();

    const lista = document.getElementById("listaProdutos");
    lista.innerHTML = "";

    produtos.forEach(p => {
      lista.innerHTML += `
        <tr>
          <td>${p.id}</td>
          <td>${p.nome}</td>
          <td>R$ ${parseFloat(p.preco).toFixed(2)}</td>
          <td>${p.estoque ?? '-'}</td>
        </tr>`;
    });
  } catch (error) {
    alert("Erro ao listar produtos: " + error);
  }
}

// Função utilitária para limpar o formulário
function limparCampos() {
  document.getElementById("id").value = "";
  document.getElementById("nome").value = "";
  document.getElementById("preco").value = "";
  document.getElementById("estoque").value = "";
}

// Função para incluir produto (POST /)
async function incluirProduto() {
  const nome = document.getElementById("nome").value;
  const preco = parseFloat(document.getElementById("preco").value);
  const estoque = parseInt(document.getElementById("estoque").value);

  if (!nome || isNaN(preco) || isNaN(estoque)) {
    alert("Preencha todos os campos!");
    return;
  }

  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nome, preco, estoque })
    });

    if (!res.ok) throw new Error("Erro ao incluir produto");

    alert("Produto incluído com sucesso!");
    limparCampos(); //  limpa os campos após inclusão
    listarProdutos();
  } catch (error) {
    alert("Erro ao incluir produto: " + error.message);
  }
}

// Função para alterar produto (PUT /:id)
async function alterarProduto() {
  const id = document.getElementById("id").value;
  const nome = document.getElementById("nome").value;
  const preco = parseFloat(document.getElementById("preco").value);
  const estoque = parseInt(document.getElementById("estoque").value);

  if (!id) {
    alert("Informe o ID do produto para alterar!");
    return;
  }

  try {
    const res = await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nome, preco, estoque })
    });

    if (!res.ok) throw new Error("Erro ao alterar produto");

    alert(" Produto alterado com sucesso!");
    limparCampos(); // opcional — limpa após alterar
    listarProdutos();
  } catch (error) {
    alert("Erro ao alterar produto: " + error.message);
  }
}

// Função para excluir produto (DELETE /:id)
async function excluirProduto() {
  const id = document.getElementById("id").value;
  if (!id) {
    alert("Informe o ID para excluir!");
    return;
  }

  if (!confirm("Deseja realmente excluir este produto?")) return;

  try {
    const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    if (!res.ok) throw new Error("Erro ao excluir produto");

    alert("Produto excluído com sucesso!");
    limparCampos(); // opcional — limpa após exclusão
    listarProdutos();
  } catch (error) {
    alert("Erro ao excluir produto: " + error.message);
  }
}

// Função para consultar produto por ID (GET /:id)
async function consultarProduto() {
  const id = document.getElementById("id").value;
  if (!id) {
    alert("Informe o ID para consultar!");
    return;
  }

  try {
    const res = await fetch(`${API_URL}/${id}`);
    if (!res.ok) {
      alert("Produto não encontrado!");
      return;
    }
    const produto = await res.json();

    document.getElementById("nome").value = produto.nome;
    document.getElementById("preco").value = produto.preco;
    document.getElementById("estoque").value = produto.estoque ?? 0;
  } catch (error) {
    alert("Erro ao consultar produto: " + error.message);
  }
}

// Carregar a lista ao abrir a página
window.onload = listarProdutos;
