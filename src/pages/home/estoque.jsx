import { useEffect, useState, useRef } from "react";
import "./estoque.css";
import lixeira from "../../assets/lixeira.png";
import x from "../../assets/x.png";
import api from "../../../services/api";

function Home() {
  const [produtos, setProdutos] = useState([]);
  const inputProduto = useRef();
  const inputPreco = useRef();
  const inputQuantidade = useRef();

  const [visivel, setVisivel] = useState(false);

  // 🔄 Buscar produtos da API
  async function getProdutos() {
    try {
      const response = await api.get("/estoque");
      setProdutos(response.data);
    } catch (error) {
      console.error("Erro ao buscar produtos:", error);
    }
  }

  // ➕ Criar novo produto
  async function createProdutos() {
    const novoProduto = {
      name: inputProduto.current.value,
      amount: inputPreco.current.value,
      quantity: inputQuantidade.current.value,
    };

    try {
      await api.post("/estoque", novoProduto);

      // Limpar os campos depois do envio
      inputProduto.current.value = "";
      inputPreco.current.value = "";
      inputQuantidade.current.value = "";

      // Atualizar a lista
      getProdutos();
    } catch (error) {
      console.error("Erro ao adicionar produto:", error);
    }
  }

  // ❌ Remover produto
  async function deleteProduto(id) {
    try {
      await api.delete(`/estoque/${id}`);
      getProdutos();
    } catch (error) {
      console.error("Erro ao deletar produto:", error);
    }
  }

  // ▶️ Chamar apenas uma vez ao carregar a página
  useEffect(() => {
    getProdutos();
  }, []);

  return (
    <>
      <button id="add" onClick={() => setVisivel(!visivel)}>
        {visivel ? "Ocultar" : "Adicionar Produto"}
      </button>
      {visivel && (
        <>
          <div className="overlay" onClick={() => setVisivel(false)}></div>

          <form className="form-container">
            <h1>Estoque</h1>
            <input
              name="produto"
              type="text"
              placeholder="Produto"
              ref={inputProduto}
            />
            <input
              name="preco"
              type="text"
              placeholder="Preço"
              ref={inputPreco}
            />
            <input
              name="quantidade"
              type="number"
              placeholder="Quantidade"
              ref={inputQuantidade}
            />
            <button type="button" onClick={createProdutos}>
              Adicionar
            </button>

            <button
              type="button"
              id="cancelar"
              onClick={() => setVisivel(false)}
            >
              <img src={x} className="icon" />
            </button>
          </form>
        </>
      )}
      <div className="produtos">
        {produtos.map((produto) => (
          <div className="produtos-container" key={produto.id}>
            <p className="texto-produto">Produto: {produto.name}</p>
            <p className="texto-produto">Preço: {produto.amount}</p>
            <p className="texto-produto">Quantidade: {produto.quantity}</p>
            <button
              id="delete"
              type="button"
              onClick={() => deleteProduto(produto.id)}
            >
              <img src={lixeira} alt="remover" />
            </button>
          </div>
        ))}
      </div>
      
       <div id="root"></div>
      <script type="module" src="/src/services/service-worker.js"></script>
      
    </>
  );
}

export default Home;
