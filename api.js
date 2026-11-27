const API_BASE_URL = "http://localhost:8080";

async function requisicao(endpoint, opcoes = {}) {
    const configuracao = {
        headers: {
            "Content-Type": "application/json",
            ...opcoes.headers
        },
        ...opcoes
    };

    try {
        const resposta = await fetch(`${API_BASE_URL}${endpoint}`, configuracao);
        const tipoConteudo = resposta.headers.get("content-type") || "";
        const dados = tipoConteudo.includes("application/json")
            ? await resposta.json()
            : await resposta.text();

        if (!resposta.ok) {
            throw new Error(typeof dados === "string" ? dados : "Erro na requisição ao servidor.");
        }

        return dados;
    } catch (erro) {
        console.error(`Erro em ${endpoint}:`, erro);
        throw erro;
    }
}

const api = {
    // --- USUÁRIOS ---
    cadastrarUsuario: (usuario) =>
        requisicao("/usuarios/cadastro", {
            method: "POST",
            body: JSON.stringify(usuario)
        }),

    loginUsuario: (credenciais) =>
        requisicao("/usuarios/login", {
            method: "POST",
            body: JSON.stringify(credenciais)
        }),

    // --- PRODUTOS ---
    listarProdutos: () =>
        requisicao("/produtos"),

    cadastrarProduto: (produto) =>
        requisicao("/produtos", {
            method: "POST",
            body: JSON.stringify(produto)
        }),

    atualizarProduto: (id, produto) =>
        requisicao(`/produtos/${id}`, {
            method: "PUT",
            body: JSON.stringify(produto)
        }),

    apagarProduto: (id) =>
        requisicao(`/produtos/${id}`, {
            method: "DELETE"
        }),

    // --- CLIENTES ---
    listarClientes: () =>
        requisicao("/clientes"),

    cadastrarCliente: (cliente) =>
        requisicao("/clientes", {
            method: "POST",
            body: JSON.stringify(cliente)
        }),

    atualizarCliente: (id, cliente) =>
        requisicao(`/clientes/${id}`, {
            method: "PUT",
            body: JSON.stringify(cliente)
        }),

    apagarCliente: (id) =>
        requisicao(`/clientes/${id}`, {
            method: "DELETE"
        }),

    // --- VENDAS ---
    listarVendas: () =>
        requisicao("/vendas"),

    cadastrarVenda: (venda) =>
        requisicao("/vendas", {
            method: "POST",
            body: JSON.stringify(venda)
        }),

    atualizarVenda: (id, venda) =>
        requisicao(`/vendas/${id}`, {
            method: "PUT",
            body: JSON.stringify(venda)
        }),

    apagarVenda: (id) =>
        requisicao(`/vendas/${id}`, {
            method: "DELETE"
        })
};