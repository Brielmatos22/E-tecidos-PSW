import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { brl } from "../utils/formatar.js";
import { calcularResumoCarrinho, prepararItensCarrinho } from "../utils/carrinho.js";
import { api, getCached } from "../utils/api.js";

export default function Carrinho({ itens = [], onAdicionar, onAtualizarQuantidade, onRemover, onLimpar }) {
  const [cacheInicial] = useState(() => getCached("produtos"));
  const [produtos, setProdutos] = useState(() => cacheInicial ?? []);
  const [carregando, setCarregando] = useState(() => cacheInicial === null);
  const [erro, setErro] = useState("");
  const [pagamento, setPagamento] = useState("Pix");
  const [finalizando, setFinalizando] = useState(false);
  const [compraConcluida, setCompraConcluida] = useState(false);

  useEffect(() => {
    let ativo = true;

    api.list("produtos")
      .then((registros) => {
        if (ativo) setProdutos(registros);
      })
      .catch((error) => {
        if (ativo) setErro(error.message);
      })
      .finally(() => {
        if (ativo) setCarregando(false);
      });

    return () => {
      ativo = false;
    };
  }, []);

  const itensComProdutos = prepararItensCarrinho(itens, produtos);
  const { subtotal, frete, total } = calcularResumoCarrinho(itensComProdutos);

  const itensDisponiveis = itensComProdutos.filter((item) => item.produto);

  async function finalizarCompra() {
    setErro("");
    setFinalizando(true);

    try {
      await api.create("compras", {
        itens: itensDisponiveis.map(({ id, quantidade }) => ({ id, quantidade })),
        pagamento,
      });
      onLimpar();
      setCompraConcluida(true);
    } catch (error) {
      setErro(error.message);
    } finally {
      setFinalizando(false);
    }
  }

  if (carregando) {
    return (
      <main className="conteudo-carrinho" aria-live="polite">
        Carregando carrinho...
      </main>
    );
  }

  if (compraConcluida) {
    return (
      <div className="pagina-carrinho">
        <main className="conteudo-carrinho">
          <section className="cartao-carrinho vazio-carrinho" aria-labelledby="titulo-compra-concluida">
            <p className="etiqueta">Pedido realizado</p>
            <h1 id="titulo-compra-concluida" role="status">Compra finalizada com sucesso!</h1>
            <p>Seu pedido foi registrado e está aguardando confirmação do pagamento.</p>
            <Link className="botao-carrinho botao-principal" to="/">
              Voltar para a loja
            </Link>
          </section>
        </main>
      </div>
    );
  }

  if (itensComProdutos.length === 0) {
    return (
      <div className="pagina-carrinho">
        <main className="conteudo-carrinho">
          <section className="cartao-carrinho vazio-carrinho" aria-labelledby="titulo-carrinho-vazio">
            <p className="etiqueta">Carrinho</p>
            <h1 id="titulo-carrinho-vazio">Seu carrinho está vazio</h1>
            <p>Adicione tecidos favoritos para continuar sua compra.</p>
            <Link className="botao-carrinho botao-principal" to="/">
              Voltar para a loja
            </Link>
          </section>
        </main>
      </div>
    );
  }

  return (
    <div className="pagina-carrinho">
      <main className="conteudo-carrinho">
        {erro && <p className="alert alert-danger" role="alert">{erro}</p>}
        <section className="cartao-carrinho" aria-labelledby="titulo-carrinho">
          <div className="cabecalho-carrinho">
            <div>
              <p className="etiqueta">Carrinho</p>
              <h1 id="titulo-carrinho">Seu pedido</h1>
            </div>
            <button className="botao-carrinho botao-secundario" type="button" onClick={onLimpar}>
              Limpar carrinho
            </button>
          </div>

          <div className="lista-carrinho">
            {itensComProdutos.map((item) => (
              <article className="item-carrinho" key={item.id}>
                {!item.produto ? (
                  <>
                    <p>Este produto não está mais disponível.</p>
                   <button
                      type="button"
                      className="botao-link"
                      onClick={() => onRemover(item.id)}
                    >
                      Remover
                    </button>
                  </>
                ) : (
                  <>
                    <img
                      src={item.produto.imagem}
                      alt={item.produto.alt}
                      className="miniatura-carrinho"
                    />

                    <div className="detalhes-item-carrinho">
                      <div className="mb-2">
                        <h2>{item.produto.titulo}</h2>
                        <p>{brl(item.produto.preco)} cada</p>
                      </div>

                      <div className="acoes-item-carrinho">
                        <div
                          className="controle-quantidade"
                          aria-label={`Quantidade de ${item.produto.titulo}`}
                        >
                          <button
                            type="button"
                            onClick={() => onAtualizarQuantidade(item.id, item.quantidade - 1)}
                            aria-label={`Diminuir quantidade de ${item.produto.titulo}`}
                          >
                            −
                          </button>
                          <span>{item.quantidade}</span>
                          <button
                            type="button"
                            onClick={() => onAdicionar(item.produto)}
                            aria-label={`Aumentar quantidade de ${item.produto.titulo}`}
                          >
                            +
                          </button>
                        </div>

                        <button
                          type="button"
                          className="botao-link"
                          onClick={() => onRemover(item.id)}
                        >
                          Remover
                        </button>
                      </div>
                    </div>

                    <strong className="valor-item-carrinho">{brl(item.subtotal)}</strong>
                  </>
                )}
              </article>
            ))}
          </div>

          <aside className="resumo-carrinho" aria-labelledby="titulo-resumo-carrinho">
            <h2 id="titulo-resumo-carrinho">Resumo</h2>
            <dl>
              <div>
                <dt>Subtotal</dt>
                <dd>{brl(subtotal)}</dd>
              </div>
              <div>
                <dt>Frete</dt>
                <dd>{brl(frete)}</dd>
              </div>
              <div className="total-carrinho">
                <dt>Total</dt>
                <dd>{brl(total)}</dd>
              </div>
            </dl>
            <label className="campo-pagamento">
              Forma de pagamento
              <select value={pagamento} onChange={(evento) => setPagamento(evento.target.value)} disabled={finalizando}>
                <option value="Pix">Pix</option>
                <option value="Boleto">Boleto</option>
                <option value="Crédito 1x">Cartão de crédito (1x)</option>
              </select>
            </label>
            <button
              className="botao-carrinho botao-principal"
              type="button"
              onClick={finalizarCompra}
              disabled={finalizando || itensDisponiveis.length === 0}
            >
              {finalizando ? "Finalizando..." : "Finalizar compra"}
            </button>
          </aside>
        </section>
      </main>
    </div>
  );
}
