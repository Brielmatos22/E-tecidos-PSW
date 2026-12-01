import { Link } from "react-router-dom";

export default function Toast({ aviso, onFechar }) {
  if (!aviso) return null;

  return (
    <div className="toast-carrinho" role="status" aria-live="polite" key={aviso.id}>
      <span className="toast-icone" aria-hidden="true">✓</span>
      <p>{aviso.texto}</p>
      <Link to="/carrinho" onClick={onFechar}>Ver carrinho</Link>
      <button type="button" onClick={onFechar} aria-label="Fechar aviso">×</button>
    </div>
  );
}
